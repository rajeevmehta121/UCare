import { expect, test } from '@playwright/test';

const apiBase = 'http://127.0.0.1:50009';

test.describe('Unified Care API endpoints', () => {
  test('validates deterministic seed integrity and expected data volume', async ({ request }) => {
    const response = await request.get(`${apiBase}/api/seed/validate`);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.valid).toBe(true);
    expect(body.errors).toEqual([]);
    expect(body.counts.tenants).toBe(3);
    expect(body.counts.facilities).toBe(14);
    expect(body.counts.participants).toBeGreaterThanOrEqual(400);
    expect(body.counts.operations).toBeGreaterThanOrEqual(700);
    expect(body.counts.drafts).toBeGreaterThanOrEqual(3);
    expect(body.counts.scenarios).toBeGreaterThanOrEqual(3);
  });

  test('returns shared LookType and LookupValue structure', async ({ request }) => {
    const response = await request.get(`${apiBase}/api/lookups`);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.lookTypes.some((item: { code: string }) => item.code === 'severity')).toBe(true);
    expect(body.lookupValues.some((item: { code: string }) => item.code === 'urgent')).toBe(true);
    expect(body.lookTypes.some((item: { code: string }) => item.code === 'workflow-outcome')).toBe(true);
    expect(body.lookupValues.some((item: { lookTypeId: string; code: string }) => item.lookTypeId === 'lt-workflow-outcome' && item.code === 'review-required')).toBe(true);
  });

  test('returns governed screen specs with 100+ page families and six-pass coverage', async ({ request }) => {
    const response = await request.get(`${apiBase}/api/screen-specs`);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.screenCount).toBe(22);
    expect(body.pageFamilyCount).toBeGreaterThanOrEqual(100);
    expect(body.componentFamilyCount).toBeGreaterThanOrEqual(60);
    expect(body.requiredPasses).toEqual(['UI', 'UX', 'Ease', 'Validation', 'Security', 'Recovery']);
    expect(body.screens.some((screen: { screenId: string; documentRef: string }) => screen.screenId === 'transport' && screen.documentRef.includes('SCR-TRN-001'))).toBe(true);
    expect(body.screens.some((screen: { screenId: string; pageFamilies: string[] }) => screen.screenId === 'configuration' && screen.pageFamilies.includes('role/device preview'))).toBe(true);
    expect(body.screens.some((screen: { screenId: string; documentRef: string }) => screen.screenId === 'workforce' && screen.documentRef.includes('SCR-WF-001'))).toBe(true);
    expect(body.screens.some((screen: { screenId: string; documentRef: string }) => screen.screenId === 'compliance' && screen.documentRef.includes('SCR-COMP-001'))).toBe(true);

    const detail = await request.get(`${apiBase}/api/screen-specs/billing`);
    expect(detail.ok()).toBeTruthy();
    const detailBody = await detail.json();
    expect(detailBody.primaryPermission).toBe('billing.view');
    expect(detailBody.pageFamilies.length).toBe(10);
    expect(detailBody.validationPass).toContain('Claim submit');

    const workforce = await request.get(`${apiBase}/api/screen-specs/workforce`);
    expect(workforce.ok()).toBeTruthy();
    const workforceBody = await workforce.json();
    expect(workforceBody.primaryPermission).toBe('workforce.view');
    expect(workforceBody.pageFamilies).toContain('credential matrix');

    const missing = await request.get(`${apiBase}/api/screen-specs/not-real`);
    expect(missing.status()).toBe(404);
    expect((await missing.json()).code).toBe('not-found');
  });

  test('returns flattened governed page families for every documented sub-screen', async ({ request }) => {
    const all = await request.get(`${apiBase}/api/screen-pages`);
    expect(all.ok()).toBeTruthy();
    const allBody = await all.json();
    expect(allBody.length).toBeGreaterThanOrEqual(161);
    expect(allBody.some((page: { screenId: string; label: string; routeFamily: string }) =>
      page.screenId === 'workforce' &&
      page.label === 'Credential Matrix' &&
      page.routeFamily.includes('/workforce/credential-matrix'),
    )).toBe(true);

    const compliance = await request.get(`${apiBase}/api/screen-pages?screenId=compliance`);
    expect(compliance.ok()).toBeTruthy();
    const complianceBody = await compliance.json();
    expect(complianceBody).toHaveLength(9);
    expect(complianceBody.some((page: { label: string; validation: string; security: string }) =>
      page.label === 'Evidence Packet Builder' &&
      page.validation.length > 10 &&
      page.security.length > 10,
    )).toBe(true);
  });

  test('validates and publishes template-first setup with permission enforcement', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/template-setups?tenantId=tenant-sunrise`);
    expect(list.ok()).toBeTruthy();
    const setups = await list.json();
    expect(setups).toHaveLength(1);
    expect(setups[0].answers.length).toBeGreaterThanOrEqual(4);
    expect(setups[0].rolePreview.some((role: { role: string }) => role.role === 'Driver')).toBe(true);
    expect(setups[0].devicePreview.some((device: { device: string; mode: string }) => device.device === 'Phone' && device.mode.includes('M-Simplified'))).toBe(true);

    const validate = await request.post(`${apiBase}/api/template-setups/setup-sun-adult-day/validate`);
    expect(validate.ok()).toBeTruthy();
    const validated = await validate.json();
    expect(validated.status).toBe('validated');
    expect(validated.validationFindings.some((finding: { code: string; resolved: boolean }) => finding.code === 'pack-conflict' && finding.resolved)).toBe(true);

    const denied = await request.post(`${apiBase}/api/template-setups/setup-sun-adult-day/publish`, {
      data: { personaId: 'user-maria-lopez' },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const published = await request.post(`${apiBase}/api/template-setups/setup-sun-adult-day/publish`, {
      data: { personaId: 'user-raj-mehta' },
    });
    expect(published.ok()).toBeTruthy();
    const publishedBody = await published.json();
    expect(publishedBody.status).toBe('published');
    expect(publishedBody.attestedBy).toBe('user-raj-mehta');
    expect(publishedBody.effectiveSummary.some((item: string) => item.includes('Role/device previews became effective'))).toBe(true);

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((item: { action: string; recordId: string }) => item.action === 'publish-template-setup' && item.recordId === 'setup-sun-adult-day')).toBe(true);
  });

  test('returns documented demo-admin failure simulation catalog', async ({ request }) => {
    const response = await request.get(`${apiBase}/api/failure-simulations`);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body).toHaveLength(13);
    for (const code of ['offline', 'backblazeUnavailable', 'documentMalwareRejection', 'aiUnavailable', 'partnerApiUnavailable', 'evvAggregatorRejection', 'overnightAnalyticsStale']) {
      expect(body.some((item: { code: string; demoAdminOnly: boolean; effect: string }) => item.code === code && item.demoAdminOnly && item.effect.length > 10)).toBe(true);
    }
  });

  test('runs morning brief generation and recommendation disposition through API', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/morning-briefs?tenantId=tenant-sunrise`);
    expect(list.ok()).toBeTruthy();
    const body = await list.json();
    expect(body).toHaveLength(1);
    expect(body[0].facts.some((fact: { label: string; source: string }) => fact.label === 'Expected attendance' && fact.source.includes('Daily Operations'))).toBe(true);
    expect(body[0].recommendations.some((rec: { status: string }) => rec.status === 'suggested')).toBe(true);

    const generated = await request.post(`${apiBase}/api/morning-briefs/brief-tenant-sunrise/generate`);
    expect(generated.ok()).toBeTruthy();
    expect((await generated.json()).status).toBe('generated');

    const accepted = await request.post(`${apiBase}/api/morning-briefs/brief-tenant-sunrise/recommendations/rec-route-b-staffing/accept`);
    expect(accepted.ok()).toBeTruthy();
    const acceptedBody = await accepted.json();
    expect(acceptedBody.recommendations.some((rec: { id: string; status: string; draftWorkItemId?: string }) => rec.id === 'rec-route-b-staffing' && rec.status === 'accepted-as-draft' && !!rec.draftWorkItemId)).toBe(true);

    const incorrect = await request.post(`${apiBase}/api/morning-briefs/brief-tenant-sunrise/recommendations/rec-med-refusal-review/mark-incorrect`);
    expect(incorrect.ok()).toBeTruthy();
    const incorrectBody = await incorrect.json();
    expect(incorrectBody.recommendations.some((rec: { id: string; status: string }) => rec.id === 'rec-med-refusal-review' && rec.status === 'marked-incorrect')).toBe(true);

    const work = await (await request.get(`${apiBase}/api/work-items?tenantId=tenant-sunrise`)).json();
    expect(work.some((item: { title: string; type: string }) => item.title.includes('Draft from morning brief') && item.type === 'recommendation')).toBe(true);
  });

  test('previews and sends secure communication threads with delivery disclosure audit', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/secure-threads?tenantId=tenant-sunrise`);
    expect(list.ok()).toBeTruthy();
    const threads = await list.json();
    expect(threads.length).toBeGreaterThanOrEqual(2);
    expect(threads.some((thread: { subject: string; privacyPreview: string }) =>
      thread.subject === 'John Smith Route B ETA update' &&
      thread.privacyPreview.includes('John is safe at Sunrise'),
    )).toBe(true);

    const blockedSend = await request.post(`${apiBase}/api/secure-threads/thread-sun-family-eta/send`, {
      data: { personaId: 'user-maria-lopez', pushDeliveryFailure: false, smsDeliveryFailure: false },
    });
    expect([200, 400]).toContain(blockedSend.status());
    const blockedSendBody = await blockedSend.json();
    if (blockedSend.status() === 400) {
      expect(blockedSendBody.code).toBe('validation-required');
    } else {
      expect(blockedSendBody.disclosureAudit[0].minimumNecessary).toBe(true);
    }

    const denied = await request.post(`${apiBase}/api/secure-threads/thread-sun-family-eta/preview`, {
      data: { personaId: 'user-david-chen', pushDeliveryFailure: false, smsDeliveryFailure: false },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const preview = await request.post(`${apiBase}/api/secure-threads/thread-sun-family-eta/preview`, {
      data: { personaId: 'user-maria-lopez', pushDeliveryFailure: false, smsDeliveryFailure: false },
    });
    expect(preview.ok()).toBeTruthy();
    const previewBody = await preview.json();
    expect(previewBody.status).toBe('previewed');
    expect(previewBody.validationFindings.filter((finding: { resolved: boolean }) => finding.resolved).length).toBeGreaterThanOrEqual(3);
    expect(previewBody.messages[0].draft).toBe(true);

    const sent = await request.post(`${apiBase}/api/secure-threads/thread-sun-family-eta/send`, {
      data: { personaId: 'user-maria-lopez', pushDeliveryFailure: true, smsDeliveryFailure: false },
    });
    expect(sent.ok()).toBeTruthy();
    const sentBody = await sent.json();
    expect(sentBody.status).toBe('queued');
    expect(sentBody.deliveryEvents.some((event: { channel: string; status: string }) => event.channel === 'sms' && event.status === 'fallback')).toBe(true);
    expect(sentBody.disclosureAudit[0].minimumNecessary).toBe(true);

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'send-secure-message' && event.recordId === 'thread-sun-family-eta')).toBe(true);
  });

  test('manages scoped partner requests through accept, clarify, retry, and invoice reconciliation API actions', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/partner-requests?tenantId=tenant-sunrise`);
    expect(list.ok()).toBeTruthy();
    const requests = await list.json();
    expect(requests.length).toBeGreaterThanOrEqual(3);
    expect(requests.some((item: { partnerName: string; scopeSummary: string }) =>
      item.partnerName === 'CareRx Demo Pharmacy' &&
      item.scopeSummary.includes('refill request'),
    )).toBe(true);

    const denied = await request.post(`${apiBase}/api/partner-requests/partner-req-sun-pharmacy-refill/accept`, {
      data: { personaId: 'user-luis-ramirez', partnerApiUnavailable: false },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const accepted = await request.post(`${apiBase}/api/partner-requests/partner-req-sun-pharmacy-refill/accept`, {
      data: { personaId: 'user-david-chen', partnerApiUnavailable: false },
    });
    expect(accepted.ok()).toBeTruthy();
    const acceptedBody = await accepted.json();
    expect(['accepted', 'retry-queued']).toContain(acceptedBody.status);
    expect(acceptedBody.validationFindings.some((finding: { code: string; resolved: boolean }) => finding.code === 'scope' && finding.resolved)).toBe(true);

    const reconciled = await request.post(`${apiBase}/api/partner-requests/partner-req-sun-pharmacy-refill/reconcile`, {
      data: { personaId: 'user-david-chen', partnerApiUnavailable: false },
    });
    expect(reconciled.ok()).toBeTruthy();
    const reconciledBody = await reconciled.json();
    expect(reconciledBody.status).toBe('invoice-exception');
    expect(reconciledBody.invoiceState).toBe('exception');

    const clarified = await request.post(`${apiBase}/api/partner-requests/partner-req-sun-wheelchair-trip/clarify`, {
      data: { personaId: 'user-david-chen', partnerApiUnavailable: false },
    });
    expect(clarified.ok()).toBeTruthy();
    expect((await clarified.json()).status).toBe('clarification-requested');

    const retry = await request.post(`${apiBase}/api/partner-requests/partner-req-sun-equipment-repair/accept`, {
      data: { personaId: 'user-david-chen', partnerApiUnavailable: true },
    });
    expect(retry.ok()).toBeTruthy();
    const retryBody = await retry.json();
    expect(retryBody.status).toBe('retry-queued');
    expect(retryBody.integrationState).toBe('retry-queued');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'reconcile-partner-invoice' && event.recordId === 'partner-req-sun-pharmacy-refill')).toBe(true);
  });

  test('manages family portal dependent authority, signatures, feedback review, and sharing API actions', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/family-portals?tenantId=tenant-brightpath&familyUserId=user-elaine-carter`);
    expect(list.ok()).toBeTruthy();
    const portals = await list.json();
    expect(portals).toHaveLength(1);
    expect(portals[0].dependents.map((item: { participantName: string }) => item.participantName)).toEqual(expect.arrayContaining(['Emily Carter', 'Jason Morris']));

    const denied = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/signatures/fam-sig-emily-plan/sign`, {
      data: { personaId: 'user-luis-ramirez', offline: false, storageUnavailable: false },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const signed = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/signatures/fam-sig-emily-plan/sign`, {
      data: { personaId: 'user-elaine-carter', offline: false, storageUnavailable: false },
    });
    expect(signed.ok()).toBeTruthy();
    let portal = await signed.json();
    let emily = portal.dependents.find((item: { participantName: string }) => item.participantName === 'Emily Carter');
    expect(emily.signatureQueue.find((item: { id: string }) => item.id === 'fam-sig-emily-plan').status).toBe('signed');

    const selected = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/dependents/person-bp-client-0002/select`, {
      data: { personaId: 'user-elaine-carter', offline: false, storageUnavailable: false },
    });
    expect(selected.ok()).toBeTruthy();
    expect((await selected.json()).selectedDependentId).toBe('person-bp-client-0002');

    const blockedSignature = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/signatures/fam-sig-jason-auth/sign`, {
      data: { personaId: 'user-elaine-carter', offline: false, storageUnavailable: false },
    });
    expect(blockedSignature.ok()).toBeTruthy();
    portal = await blockedSignature.json();
    const jason = portal.dependents.find((item: { participantName: string }) => item.participantName === 'Jason Morris');
    expect(jason.signatureQueue[0].status).toBe('blocked');

    const feedback = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/feedback/fam-feedback-jason-route/submit`, {
      data: { personaId: 'user-elaine-carter', offline: true, storageUnavailable: true },
    });
    expect(feedback.ok()).toBeTruthy();
    portal = await feedback.json();
    const feedbackItem = portal.dependents.find((item: { participantName: string }) => item.participantName === 'Jason Morris').feedbackDrafts[0];
    expect(feedbackItem.status).toBe('escalated');
    expect(feedbackItem.attachmentState).toBe('pending-upload');
    expect(feedbackItem.trackingId).toContain('FAM-FAM-FEEDBACK-JASON-ROUTE');

    const sharing = await request.post(`${apiBase}/api/family-portals/family-portal-elaine-carter/sharing/fam-share-jason-school/request`, {
      data: { personaId: 'user-elaine-carter', offline: false, storageUnavailable: false },
    });
    expect(sharing.ok()).toBeTruthy();
    portal = await sharing.json();
    expect(portal.dependents.find((item: { participantName: string }) => item.participantName === 'Jason Morris').sharingRequests[0].status).toBe('blocked');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-brightpath`)).json();
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'submit-family-feedback' && event.recordId === 'fam-feedback-jason-route')).toBe(true);
  });

  test('manages admin access profiles with preview, session revoke, and role-change controls through API', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/admin/users?tenantId=tenant-sunrise`);
    expect(list.ok()).toBeTruthy();
    const users = await list.json();
    expect(users.length).toBeGreaterThanOrEqual(3);
    expect(users.some((item: { displayName: string }) => item.displayName === 'Maria Lopez')).toBe(true);

    const denied = await request.post(`${apiBase}/api/admin/users/user-maria-lopez/preview`, {
      data: { personaId: 'user-david-chen' },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const preview = await request.post(`${apiBase}/api/admin/users/user-maria-lopez/preview`, {
      data: { personaId: 'user-raj-mehta' },
    });
    expect(preview.ok()).toBeTruthy();
    let profile = await preview.json();
    expect(profile.riskFindings.find((item: { code: string }) => item.code === 'effective-preview').resolved).toBe(true);

    const revoked = await request.post(`${apiBase}/api/admin/users/user-maria-lopez/sessions/sess-maria-laptop/revoke`, {
      data: { personaId: 'user-raj-mehta' },
    });
    expect(revoked.ok()).toBeTruthy();
    profile = await revoked.json();
    expect(profile.sessions.find((item: { id: string }) => item.id === 'sess-maria-laptop').status).toBe('revoked');

    const roleChange = await request.post(`${apiBase}/api/admin/users/user-raj-mehta/role-change`, {
      data: { personaId: 'user-raj-mehta', roleBundle: 'Incident Closer' },
    });
    expect(roleChange.ok()).toBeTruthy();
    expect((await roleChange.json()).pendingRoleChange).toBe('blocked');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'revoke-admin-session' && event.recordId === 'user-maria-lopez')).toBe(true);
  });

  test('filters participants and operations by tenant without cross-tenant leakage', async ({ request }) => {
    const sunrisePeople = await (await request.get(`${apiBase}/api/participants?tenantId=tenant-sunrise&q=John`)).json();
    expect(sunrisePeople.some((person: { legalName: string }) => person.legalName === 'John Smith')).toBe(true);

    const brightPathPeople = await (await request.get(`${apiBase}/api/participants?tenantId=tenant-brightpath&q=John`)).json();
    expect(brightPathPeople.some((person: { legalName: string }) => person.legalName === 'John Smith')).toBe(false);

    const billing = await (await request.get(`${apiBase}/api/operations/billing?tenantId=tenant-sunrise`)).json();
    expect(billing.length).toBeGreaterThan(10);
    expect(billing.every((row: { tenantId: string; category: string }) => row.tenantId === 'tenant-sunrise' && row.category === 'billing')).toBe(true);

    const workforce = await (await request.get(`${apiBase}/api/operations/workforce?tenantId=tenant-sunrise`)).json();
    expect(workforce.length).toBeGreaterThan(5);
    expect(workforce.every((row: { tenantId: string; category: string }) => row.tenantId === 'tenant-sunrise' && row.category === 'workforce')).toBe(true);

    const compliance = await (await request.get(`${apiBase}/api/operations/compliance?tenantId=tenant-sunrise`)).json();
    expect(compliance.length).toBeGreaterThan(5);
    expect(compliance.every((row: { tenantId: string; category: string }) => row.tenantId === 'tenant-sunrise' && row.category === 'compliance')).toBe(true);
  });

  test('returns concrete workflow runs by tenant', async ({ request }) => {
    const sunrise = await (await request.get(`${apiBase}/api/workflow-runs?tenantId=tenant-sunrise`)).json();
    expect(sunrise.some((run: { id: string }) => run.id === 'run-adult-day-journey')).toBe(true);
    expect(sunrise.some((run: { id: string }) => run.id === 'run-transport-disruption')).toBe(true);
    expect(sunrise.every((run: { tenantId: string }) => run.tenantId === 'tenant-sunrise')).toBe(true);

    const brightPath = await (await request.get(`${apiBase}/api/workflow-runs?tenantId=tenant-brightpath`)).json();
    expect(brightPath.some((run: { id: string }) => run.id === 'run-aba-session')).toBe(true);
    expect(brightPath.some((run: { id: string }) => run.id === 'run-adult-day-journey')).toBe(false);
  });

  test('returns workflow run detail and not-found behavior', async ({ request }) => {
    const detail = await request.get(`${apiBase}/api/workflow-runs/run-family-partner`);
    expect(detail.ok()).toBeTruthy();
    const body = await detail.json();
    expect(body.name).toBe('Family and pharmacy partner coordination');
    expect(body.steps.length).toBeGreaterThanOrEqual(5);
    expect(body.securityGates.some((gate: string) => gate.includes('Partner sees assigned transaction only'))).toBe(true);

    const missing = await request.get(`${apiBase}/api/workflow-runs/not-real`);
    expect(missing.status()).toBe(404);
    expect((await missing.json()).code).toBe('not-found');
  });

  test('returns document storage and AI voice resilience state by tenant', async ({ request }) => {
    const storage = await (await request.get(`${apiBase}/api/storage-items?tenantId=tenant-sunrise`)).json();
    expect(storage.some((item: { filename: string; storageState: string }) => item.filename === 'malware-test-file.pdf' && item.storageState === 'rejected')).toBe(true);
    expect(storage.some((item: { filename: string; storageState: string }) => item.filename === 'refusal-evidence.jpg' && item.storageState === 'queued')).toBe(true);

    const ai = await (await request.get(`${apiBase}/api/ai-voice-jobs?tenantId=tenant-sunrise`)).json();
    expect(ai.some((job: { outputTitle: string; status: string }) => job.outputTitle === 'Medication refusal incident summary' && job.status === 'draft-ready')).toBe(true);
    expect(ai.some((job: { outputTitle: string; riskLevel: number }) => job.outputTitle === 'Voice command confirmation' && job.riskLevel === 4)).toBe(true);
  });

  test('transitions workflow runs and records blocker behavior through API', async ({ request }) => {
    const blockedAdvance = await request.post(`${apiBase}/api/workflow-runs/run-adult-day-journey/advance`);
    expect([200, 400]).toContain(blockedAdvance.status());
    const blockedAdvanceBody = await blockedAdvance.json();
    if (blockedAdvance.status() === 400) {
      expect(blockedAdvanceBody.code).toBe('workflow-blocked');
    } else {
      expect(blockedAdvanceBody.status).toBe('in-progress');
    }

    const resolved = await request.post(`${apiBase}/api/workflow-runs/run-adult-day-journey/resolve-blocker`);
    expect(resolved.ok()).toBeTruthy();
    const resolvedBody = await resolved.json();
    expect(resolvedBody.status).toBe('in-progress');
    expect(resolvedBody.steps.some((step: { state: string }) => step.state === 'current')).toBe(true);

    const advanced = await request.post(`${apiBase}/api/workflow-runs/run-transport-disruption/advance`);
    expect(advanced.ok()).toBeTruthy();
    const advancedBody = await advanced.json();
    expect(advancedBody.status).toBe('in-progress');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((event: { action: string }) => event.action === 'resolve-workflow-blocker')).toBe(true);
    expect(audit.some((event: { action: string }) => event.action === 'advance-workflow')).toBe(true);
  });

  test('records workflow detail actions through API with validation and audit', async ({ request }) => {
    const missingNote = await request.post(`${apiBase}/api/workflow-runs/run-family-partner/action`, {
      data: { outcomeCode: 'review-required', note: '   ', submit: false, fields: [] },
    });
    expect(missingNote.status()).toBe(400);
    expect((await missingNote.json()).code).toBe('validation-required');

    const missingField = await request.post(`${apiBase}/api/workflow-runs/run-family-partner/action`, {
      data: {
        outcomeCode: 'review-required',
        note: 'Partner request reviewed for scoped access.',
        submit: false,
        fields: [{ label: 'Recipient authority', value: '', required: true }],
      },
    });
    expect(missingField.status()).toBe(400);
    expect((await missingField.json()).code).toBe('field-validation-required');

    const saved = await request.post(`${apiBase}/api/workflow-runs/run-family-partner/action`, {
      data: {
        outcomeCode: 'review-required',
        note: 'Partner request reviewed for scoped access.',
        submit: false,
        fields: [
          { label: 'Recipient authority', value: 'Priya Smith authorized for care updates', required: true },
          { label: 'Partner transaction scope', value: 'David Chen sees refill request only', required: true },
        ],
      },
    });
    expect(saved.ok()).toBeTruthy();
    const savedBody = await saved.json();
    expect(savedBody.artifacts[0].label).toBe('Workflow action draft: Review Required');
    const fieldEdits = await (await request.get(`${apiBase}/api/workflow-field-edits?runId=run-family-partner`)).json();
    expect(fieldEdits.some((edit: { fieldLabel: string; newValue: string; action: string }) =>
      edit.fieldLabel === 'Recipient authority' &&
      edit.newValue === 'Priya Smith authorized for care updates' &&
      edit.action === 'save-draft',
    )).toBe(true);

    const submitted = await request.post(`${apiBase}/api/workflow-runs/run-template-publish/action`, {
      data: {
        outcomeCode: 'reauthenticated',
        note: 'Customer attestation and step-up completed.',
        submit: true,
        fields: [
          { label: 'Customer attestation name', value: 'Raj Mehta for Sunrise demo configuration', required: true },
          { label: 'Publish snapshot', value: 'Version 2026.7 staged', required: true },
        ],
      },
    });
    expect(submitted.ok()).toBeTruthy();
    const submittedBody = await submitted.json();
    expect(submittedBody.status).toBe('complete');
    expect(submittedBody.artifacts[0].label).toBe('Workflow submit audit: Reauthenticated');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-sunrise`)).json();
    expect(audit.some((event: { action: string; reason: string }) => event.action === 'submit-workflow-action' && event.reason.includes('Customer attestation') && event.reason.includes('2 fields'))).toBe(true);
  });

  test('evaluates access and separation of duties through API', async ({ request }) => {
    const allowed = await request.post(`${apiBase}/api/access/evaluate`, {
      data: {
        personaId: 'user-maria-lopez',
        tenantId: 'tenant-sunrise',
        permissionCode: 'transport.dispatch',
        recordOwnerUserId: 'user-luis-ramirez',
      },
    });
    expect(allowed.ok()).toBeTruthy();
    expect((await allowed.json()).allowed).toBe(true);

    const blocked = await request.post(`${apiBase}/api/access/evaluate`, {
      data: {
        personaId: 'user-maria-lopez',
        tenantId: 'tenant-sunrise',
        permissionCode: 'billing.submit',
        recordOwnerUserId: 'user-maria-lopez',
      },
    });
    const blockedBody = await blocked.json();
    expect(blockedBody.allowed).toBe(false);
    expect(blockedBody.denialReason).toContain('Separation of duties');
    expect(blockedBody.requiresIndependentApprover).toBe(true);
  });

  test('resolves work item idempotently enough for demo state transition', async ({ request }) => {
    const before = await (await request.get(`${apiBase}/api/work-items?tenantId=tenant-sunrise`)).json();
    expect(before.some((item: { id: string; status: string }) => item.id === 'work-sun-route-driver')).toBe(true);

    const resolve = await request.post(`${apiBase}/api/work-items/work-sun-route-driver/resolve`);
    expect(resolve.ok()).toBeTruthy();
    expect((await resolve.json()).status).toBe('resolved');

    const after = await (await request.get(`${apiBase}/api/work-items?tenantId=tenant-sunrise`)).json();
    expect(after.some((item: { id: string; status: string }) => item.id === 'work-sun-route-driver' && item.status === 'resolved')).toBe(true);
  });

  test('manages participant workspace selection, authority refresh, and duplicate review through API', async ({ request }) => {
    const list = await request.get(`${apiBase}/api/participant-management?tenantId=tenant-brightpath`);
    expect(list.ok()).toBeTruthy();
    const workspaces = await list.json();
    expect(workspaces).toHaveLength(1);
    expect(workspaces[0].participants.map((item: { legalName: string }) => item.legalName)).toEqual(expect.arrayContaining(['Emily Carter', 'Jason Morris']));

    const denied = await request.post(`${apiBase}/api/participant-management/pm-brightpath/merge-candidates/merge-emily-legacy/queue`, {
      data: { personaId: 'user-luis-ramirez' },
    });
    expect(denied.status()).toBe(403);
    expect((await denied.json()).code).toBe('permission-denied');

    const refresh = await request.post(`${apiBase}/api/participant-management/pm-brightpath/relationship-authorities/rel-emily-school/refresh`, {
      data: { personaId: 'user-maya-patel' },
    });
    expect(refresh.ok()).toBeTruthy();
    const refreshBody = await refresh.json();
    const emily = refreshBody.participants.find((item: { participantId: string }) => item.participantId === 'person-bp-client-0001');
    expect(emily.relationshipAuthorities.some((authority: { id: string; status: string; expires: string }) => authority.id === 'rel-emily-school' && authority.status === 'active' && authority.expires === '2027-07-31')).toBe(true);

    const queued = await request.post(`${apiBase}/api/participant-management/pm-brightpath/merge-candidates/merge-emily-legacy/queue`, {
      data: { personaId: 'user-maya-patel' },
    });
    expect(queued.ok()).toBeTruthy();
    const queuedBody = await queued.json();
    expect(queuedBody.participants[0].mergeCandidates.some((candidate: { id: string; status: string }) => candidate.id === 'merge-emily-legacy' && candidate.status === 'queued-review')).toBe(true);

    const selected = await request.post(`${apiBase}/api/participant-management/pm-brightpath/participants/person-bp-client-0002/select`, {
      data: { personaId: 'user-maya-patel' },
    });
    expect(selected.ok()).toBeTruthy();
    expect((await selected.json()).selectedParticipantId).toBe('person-bp-client-0002');

    const audit = await (await request.get(`${apiBase}/api/audit?tenantId=tenant-brightpath`)).json();
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'queue-participant-merge' && event.recordId === 'merge-emily-legacy')).toBe(true);
    expect(audit.some((event: { action: string; recordId: string }) => event.action === 'refresh-relationship-authority' && event.recordId === 'rel-emily-school')).toBe(true);
  });
});
