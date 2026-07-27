import { expect, test, type Page } from '@playwright/test';

const screens = [
  ['work', 'My Work'],
  ['participants', 'Participants'],
  ['intake', 'Intake'],
  ['operations', 'Daily Ops'],
  ['transport', 'Transport'],
  ['medication', 'Medication'],
  ['incidents', 'Incidents'],
  ['capa', 'CAPA'],
  ['billing', 'Billing'],
  ['documents', 'Documents'],
  ['partners', 'Partners'],
  ['family', 'Family'],
  ['analytics', 'Analytics'],
  ['plans', 'Plans'],
  ['services', 'Services'],
  ['workforce', 'Workforce'],
  ['notifications', 'Notifications'],
  ['compliance', 'Compliance'],
  ['configuration', 'Config'],
  ['admin', 'Admin'],
] as const;

async function gotoScreen(page: Page, screenId: string) {
  await page.goto(`/${screenId}`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toBeVisible();
}

test.describe('Unified Care operational shell', () => {
  test.setTimeout(60_000);

  test('loads My Work with compact ERP shell, context, metrics, work queue, and control passes', async ({ page }) => {
    await gotoScreen(page, '/work'.replace('/', ''));

    await expect(page.getByText('Unified Care')).toBeVisible();
    await expect(page.getByLabel('User')).toBeVisible();
    await expect(page.getByLabel('Company')).toBeVisible();
    await expect(page.locator('.topbar').getByLabel('Facility')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'My Work' })).toBeVisible();
    await expect(page.getByText('Active people')).toBeVisible();
    await expect(page.getByText('Urgent work')).toBeVisible();
    await expect(page.getByText('Screen Control Passes')).toBeVisible();
    await expect(page.getByText('Workflow Runbook')).toBeVisible();
    await expect(page.getByText('Route B has no driver')).toBeVisible();
    await expect(page.locator('.validation-summary').getByText('Medication refusal requires incident follow-up')).toBeVisible();

    const rows = page.locator('.work-item');
    await expect(rows).toHaveCount(await rows.count());
    expect(await rows.count()).toBeGreaterThanOrEqual(10);
  });

  test('supports route navigation for every major screen family', async ({ page }) => {
    for (const [screenId, title] of screens) {
      await gotoScreen(page, screenId);
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
      await expect(page.locator('.main-panel .toolbar strong').getByText(`${title} Queue`, { exact: true })).toBeVisible();
      await expect(page.getByText(`${title} Guided Workspace`)).toBeVisible();
      await expect(page.locator('.validation-summary strong').getByText('Submit Gate', { exact: true })).toBeVisible();
      await expect(page.getByText('Screen Control Passes')).toBeVisible();
    }
  });

  test('design-system gallery renders required compact ERP wrappers with operational data', async ({ page }) => {
    await page.goto('/component-gallery', { waitUntil: 'domcontentloaded' });
    const gallery = page.locator('.component-gallery');
    await expect(gallery.getByText('Design System Gallery')).toBeVisible();
    await expect(gallery.locator('cp-filter-toolbar')).toBeVisible();
    await expect(gallery.locator('cp-context-selector')).toBeVisible();
    await expect(gallery.locator('cp-responsive-record-list button')).toHaveCount(9);
    await expect(gallery.locator('cp-mobile-record-list button')).toHaveCount(9);
    await expect(gallery.locator('cp-work-item-list button')).toHaveCount(6);
    await expect(gallery.getByText('Late route affects medication window')).toBeVisible();
    await expect(gallery.getByText('AI note draft')).toBeVisible();
    await expect(gallery.getByText('Family update thread')).toBeVisible();
    await expect(gallery.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('template-first setup validates, publishes, and exposes effective configuration inspector', async ({ page }) => {
    await gotoScreen(page, 'configuration');
    await page.getByLabel('User').selectOption('user-raj-mehta');
    const panel = page.locator('.template-setup-panel');
    await expect(panel.getByText('Template-First Setup')).toBeVisible();
    await expect(panel.getByText('Adult Day with Transportation/Medication/Meals')).toBeVisible();
    await expect(panel.getByText('Which services should open on first publish?')).toBeVisible();
    await expect(panel.getByText('Center Administrator')).toBeVisible();
    await expect(panel.getByText('Phone')).toBeVisible();
    await expect(panel.getByText('Publish requires reauthentication and configuration.publish')).toBeVisible();

    await page.getByRole('button', { name: 'Validate dependencies' }).click();
    await expect(page.locator('.template-finding').filter({ hasText: 'All guided questions answered' }).getByText('resolved')).toBeVisible();
    await page.getByRole('button', { name: 'Publish to workspace' }).click();
    await expect(panel.getByText(/Template tpl-adult-day-trans-med published/)).toBeVisible();
    await expect(page.getByText('Effective configuration inspector ready')).toBeVisible();
    await expect(page.getByText('Published template changed facility/program workspace behavior.')).toBeVisible();
  });

  test('demo-admin failure simulation toolbar toggles degraded states without losing core work', async ({ page }) => {
    await gotoScreen(page, 'documents');
    await page.getByLabel('User').selectOption('user-raj-mehta');
    const simulator = page.locator('.failure-simulation-panel');
    await expect(simulator.getByText('Failure Simulation')).toBeVisible();
    await expect(simulator.locator('.failure-toggle-grid button')).toHaveCount(13);

    await simulator.getByRole('button', { name: /Backblaze unavailable/ }).click({ force: true });
    await simulator.getByRole('button', { name: /AI unavailable/ }).click({ force: true });
    await simulator.getByRole('button', { name: /EVV aggregator rejection/ }).click({ force: true });

    await expect(page.locator('.status-strip').getByText('Queued')).toBeVisible();
    await expect(page.locator('.status-strip').getByText('Degraded')).toBeVisible();
    const resilience = page.locator('.resilience-panel');
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'Backblaze unavailable' }).first()).toBeVisible();
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'AI unavailable' }).first()).toBeVisible();
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'EVV aggregator rejection' }).first()).toBeVisible();
    await expect(resilience.getByText('Document upload metadata queues and binary transfer waits.')).toBeVisible();
    await expect(page.getByText('Screen Control Passes')).toBeVisible();
  });

  test('overnight analytics morning brief creates draft tasks and dispositions AI suggestions', async ({ page }) => {
    await gotoScreen(page, 'analytics');
    const brief = page.locator('.morning-brief-panel');
    await expect(brief.locator('.toolbar strong').getByText('Morning Brief', { exact: true })).toBeVisible();
    await expect(brief.getByText('Deterministic Facts')).toBeVisible();
    await expect(brief.getByText('Statistical Signals')).toBeVisible();
    await expect(brief.getByText('AI Suggestions - Human Disposition Required')).toBeVisible();

    await brief.getByRole('button', { name: 'Generate Morning Brief' }).click();
    await expect(brief.getByText('generated')).toBeVisible();
    await expect(brief.getByText('Expected attendance')).toBeVisible();
    await expect(brief.getByText('+18% vs last 4 Mondays')).toBeVisible();

    await brief.locator('.recommendation-row').filter({ hasText: 'Open Route B staffing intervention' }).getByRole('button', { name: 'Accept as draft task' }).click();
    await expect(brief.locator('.recommendation-row').filter({ hasText: 'Open Route B staffing intervention' }).getByText('accepted-as-draft')).toBeVisible();
    await expect(brief.locator('.recommendation-row').filter({ hasText: 'Open Route B staffing intervention' }).getByText(/work-brief-draft-/)).toBeVisible();

    await brief.locator('.recommendation-row').filter({ hasText: 'Create medication refusal review huddle' }).getByRole('button', { name: 'Mark incorrect' }).click();
    await expect(brief.locator('.recommendation-row').filter({ hasText: 'Create medication refusal review huddle' }).getByText('marked-incorrect')).toBeVisible();
  });

  test('renders screen acceptance contract for representative ERP route families', async ({ page }) => {
    const acceptanceRoutes = [
      ['work', 'SCR-WORK-001', 'task queue', 'deduplicated work queue', '45 visible active work items'],
      ['participants', 'SCR-PER-001', 'relationships', 'participant table', '400+ participants seeded'],
      ['operations', 'SCR-DEL-001', 'service delivery', 'attendance board', 'Hundreds of attendance/service records'],
      ['transport', 'SCR-TRN-001', 'driver mobile', 'route board', 'Multiple routes, vehicles, drivers'],
      ['billing', 'SCR-BIL-001', 'claim readiness', 'authorization ledger', 'Seeded claim value'],
      ['plans', 'SCR-PLAN-001', 'plan editor', 'plan goal grid', 'Plan and assessment rows'],
      ['services', 'SCR-SVC-001', 'service definition editor', 'service definition grid', 'Service rows include active'],
      ['workforce', 'SCR-WF-001', 'credential matrix', 'credential matrix', 'Workforce rows include active'],
      ['notifications', 'SCR-NOT-001', 'secure thread', 'notification queue', 'Notification and communication rows'],
      ['compliance', 'SCR-COMP-001', 'evidence packet builder', 'requirement registry table', 'Compliance rows include calendar'],
      ['configuration', 'SCR-CFG-001', 'role/device preview', 'template questionnaire', 'Template records include draft'],
      ['admin', 'SCR-ADM-001', 'role bundles', 'effective access preview', 'multi-tenant, multi-role access'],
    ] as const;

    for (const [screenId, documentRef, pageFamily, componentFamily, volumeTarget] of acceptanceRoutes) {
      await gotoScreen(page, screenId);
      const panel = page.locator('.acceptance-panel');
      await expect(panel.getByText(documentRef)).toBeVisible();
      await expect(panel.getByText(pageFamily, { exact: true }).first()).toBeVisible();
      await expect(panel.getByText(componentFamily, { exact: true }).first()).toBeVisible();
      await expect(panel.getByText(/UI:/)).toBeVisible();
      await expect(panel.getByText(/UX:/)).toBeVisible();
      await expect(panel.getByText(/Ease:/)).toBeVisible();
      await expect(panel.getByText(/Validation:/)).toBeVisible();
      await expect(panel.getByText(/Security:/)).toBeVisible();
      await expect(panel.getByText(/Permission:/)).toBeVisible();
      await expect(panel.getByText(/Recovery:/)).toBeVisible();
      await expect(panel.getByText(volumeTarget)).toBeVisible();
    }
  });

  test('redirects unknown screen routes to the governed My Work route', async ({ page }) => {
    await page.goto('/not-a-screen', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/work$/);
    await expect(page.getByRole('heading', { name: 'My Work' })).toBeVisible();
  });

  test('deduplicated My Work item opens detail and can be resolved without duplicate role switching', async ({ page }) => {
    await gotoScreen(page, 'work');

    const item = page.getByText('Route B has no driver').first();
    await item.click();
    await expect(page.getByRole('heading', { name: 'Route B has no driver' })).toBeVisible();
    await expect(page.locator('.drawer dd').getByText('Transportation Dispatcher, Facility Administrator, On-Call Manager', { exact: true })).toBeVisible();
    await expect(page.locator('.validation-summary').getByText('Permission passed')).toBeVisible();
    await page.getByRole('button', { name: 'Close detail' }).click();

    await page.locator('.work-item').filter({ hasText: 'Route B has no driver' }).getByRole('button', { name: 'Assign replacement' }).click();
    await expect(page.getByText('Route B has no driver')).toHaveCount(0);
  });

  test('tenant/persona switch isolates data and displays demo navigator boundary', async ({ page }) => {
    await gotoScreen(page, 'participants');

    await expect(page.getByRole('heading', { name: 'Participants' })).toBeVisible();
    await expect(page.locator('.responsive-table').getByText('John Smith', { exact: true })).toBeVisible();

    await page.getByLabel('User').selectOption('user-raj-mehta');
    await expect(page.getByText('DEMO ONLY - NOT A PRODUCTION ROLE')).toBeVisible();
    await page.getByLabel('Company').selectOption('tenant-brightpath');
    await expect(page.locator('.page-header').getByText('BrightPath Behavioral Health Group')).toBeVisible();
    await expect(page.locator('.responsive-table').getByText('Emily Carter', { exact: true })).toBeVisible();
    await expect(page.locator('.responsive-table').getByText('John Smith', { exact: true })).toHaveCount(0);
  });

  test('participant workspace enforces relationship authority refresh and duplicate review actions', async ({ page }) => {
    await gotoScreen(page, 'participants');
    const panel = page.locator('.participant-management-panel');
    await expect(panel.getByText('Participant Workspace')).toBeVisible();
    await expect(panel.locator('.participant-hero strong').getByText('John Smith', { exact: true })).toBeVisible();
    await expect(panel.getByText('Relationship Authorities')).toBeVisible();
    await expect(panel.getByText('Visibility Timeline')).toBeVisible();

    await page.getByLabel('User').selectOption('user-raj-mehta');
    await page.getByLabel('Company').selectOption('tenant-brightpath');
    await expect(panel.locator('.participant-hero strong').getByText('Emily Carter', { exact: true })).toBeVisible();
    await expect(panel.getByText('Emily Carter legacy intake duplicate')).toBeVisible();

    await panel.locator('.participant-merge-row').filter({ hasText: 'Emily Carter legacy intake duplicate' }).getByRole('button', { name: 'Queue review' }).click();
    await expect(panel.locator('.participant-merge-row').filter({ hasText: 'Emily Carter legacy intake duplicate' }).getByText('queued-review')).toBeVisible();

    await panel.locator('.participant-authority-row').filter({ hasText: 'North Brunswick School BCBA' }).getByRole('button', { name: 'Refresh' }).click();
    await expect(panel.locator('.participant-authority-row').filter({ hasText: 'North Brunswick School BCBA' }).getByText('2027-07-31')).toBeVisible();

    await panel.locator('.participant-switcher-card').filter({ hasText: 'Jason Morris' }).click();
    await expect(panel.locator('.participant-hero strong').getByText('Jason Morris', { exact: true })).toBeVisible();
    await expect(panel.getByText('Authorization risk flagged')).toBeVisible();
  });

  test('guided workflow changes by screen and exposes validation/security gates', async ({ page }) => {
    await gotoScreen(page, 'transport');
    await expect(page.getByText('Route status')).toBeVisible();
    await expect(page.locator('label').filter({ hasText: 'Route status' }).locator('input')).toHaveValue('Route B missing driver');
    await expect(page.getByText('Replacement must pass credential and vehicle checks')).toBeVisible();
    await expect(page.getByRole('button', { name: 'View eligible replacements' })).toBeVisible();

    await gotoScreen(page, 'billing');
    await expect(page.locator('label').filter({ hasText: 'Claim readiness' }).locator('input')).toHaveValue('Blocked - note / EVV / credential');
    await expect(page.locator('label').filter({ hasText: 'Appeal draft' }).locator('input')).toHaveValue('AI-assisted; human submit required');
    await expect(page.getByRole('button', { name: 'Resolve claim blocker' })).toBeVisible();

    await gotoScreen(page, 'configuration');
    await expect(page.getByText('Reauthentication required')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Answer questionnaire' })).toBeVisible();

    await gotoScreen(page, 'workforce');
    await expect(page.locator('label').filter({ hasText: 'Credential matrix' }).locator('input')).toHaveValue('7 credentials expiring in 30 days');
    await expect(page.getByRole('button', { name: 'Review credential matrix' })).toBeVisible();
    await expect(page.getByText('Workforce Credential and Coverage Board')).toBeVisible();
    await expect(page.getByText('Delegation cannot include protected close or submit actions.')).toBeVisible();

    await gotoScreen(page, 'compliance');
    await expect(page.locator('label').filter({ hasText: 'Requirement registry' }).locator('input')).toHaveValue('Rule version and evidence packet linked');
    await expect(page.getByRole('button', { name: 'Open evidence packet' })).toBeVisible();
    await expect(page.getByText('Compliance Evidence and Risk Board')).toBeVisible();
    await expect(page.getByText('Closure requires current rule version, complete evidence, attestation, and reviewer independence.')).toBeVisible();
  });

  test('specialized ERP panels expose route-family control boards', async ({ page }) => {
    const boards = [
      ['plans', 'Assessment and Plan Control Board', 'Plan finalization requires signature, approval, and goal linkage.'],
      ['services', 'Service Catalog Publishing Board', 'Package composer blocks incompatible capability combinations.'],
      ['workforce', 'Workforce Credential and Coverage Board', 'Scheduling blocks expired credentials and invalid staff-service combinations.'],
      ['notifications', 'Notification and Communication Governance', 'Recipient authority and preference policies run before send.'],
      ['compliance', 'Compliance Evidence and Risk Board', 'Survey response cannot close without owner and due date.'],
    ] as const;

    for (const [screenId, title, validation] of boards) {
      await gotoScreen(page, screenId);
      const panel = page.locator('.specialized-panel');
      await expect(panel.getByText(title)).toBeVisible();
      await expect(panel.getByText('Operational Lanes')).toBeVisible();
      await expect(panel.getByText('Validation Gates')).toBeVisible();
      await expect(panel.getByText('Security / Permissions')).toBeVisible();
      await expect(panel.getByText('Next Actions')).toBeVisible();
      await expect(panel.getByText(validation)).toBeVisible();
      await expect(panel.locator('.specialized-row')).toHaveCount(5);
    }
  });

  test('secure communications preview, fallback delivery, and disclosure audit are enforced', async ({ page }) => {
    await gotoScreen(page, 'notifications');
    const panel = page.locator('.secure-communications-panel');
    await expect(panel.getByText('Secure Communications')).toBeVisible();
    await expect(panel.getByText('John Smith Route B ETA update')).toBeVisible();
    await expect(panel.getByText('Lock-screen preview removes diagnosis, medication, and incident details')).toBeVisible();

    const familyThread = panel.locator('.communication-thread').filter({ hasText: 'John Smith Route B ETA update' });
    await expect(familyThread.getByText('Minimum Necessary Preview')).toBeVisible();
    await expect(familyThread.getByRole('button', { name: 'Send with audit' })).toBeDisabled();
    await familyThread.getByRole('button', { name: 'Preview message' }).click();
    await expect(familyThread.getByText('previewed')).toBeVisible();
    await expect(familyThread.getByText('resolved')).toHaveCount(3);
    await expect(familyThread.getByText('draft', { exact: true })).toBeVisible();

    await familyThread.getByRole('button', { name: 'Send with audit' }).click();
    await expect(familyThread.getByText('delivered').first()).toBeVisible();
    await expect(familyThread.getByText('push · delivered')).toBeVisible();
    await expect(familyThread.getByText('Disclosure Audit', { exact: true })).toBeVisible();
    await expect(familyThread.getByText(/disc-thread-sun-family-eta/)).toBeVisible();
    await expect(page.getByText('send-secure-message')).toBeVisible();
  });

  test('partner request portal handles scoped assignment, retry, clarification, and invoice reconciliation', async ({ page }) => {
    await gotoScreen(page, 'partners');
    await page.getByLabel('User').selectOption('user-raj-mehta');
    const panel = page.locator('.partner-requests-panel');
    await expect(panel.getByText('Partner Request Portal')).toBeVisible();
    await expect(panel.getByText('CareRx Demo Pharmacy')).toBeVisible();
    await expect(panel.getByText('Garden State Accessible Transport')).toBeVisible();
    await expect(panel.getByText('HealthEquip Demo Supply')).toBeVisible();

    const pharmacy = panel.locator('.partner-request-card').filter({ hasText: 'CareRx Demo Pharmacy' });
    await expect(pharmacy.getByText('David Chen sees refill request')).toBeVisible();
    await pharmacy.getByRole('button', { name: 'Accept' }).click();
    await expect(pharmacy.getByText('accepted').first()).toBeVisible();
    await expect(pharmacy.getByText('sent')).toBeVisible();

    await pharmacy.getByRole('button', { name: 'Reconcile invoice' }).click();
    await expect(pharmacy.getByText('invoice-exception').first()).toBeVisible();
    await expect(pharmacy.getByText('exception', { exact: true })).toBeVisible();

    const transport = panel.locator('.partner-request-card').filter({ hasText: 'Garden State Accessible Transport' });
    await transport.getByRole('button', { name: 'Clarify' }).click();
    await expect(transport.getByText('clarification-requested').first()).toBeVisible();
    await expect(page.getByText('request-partner-clarification', { exact: true })).toBeVisible();

    const equipment = panel.locator('.partner-request-card').filter({ hasText: 'HealthEquip Demo Supply' });
    await page.locator('.failure-simulation-panel').getByRole('button', { name: /Partner API unavailable/ }).click({ force: true });
    await equipment.getByRole('button', { name: 'Accept' }).click();
    await expect(equipment.getByText('retry-queued').first()).toBeVisible();
    await expect(equipment.getByText('Partner API unavailable; request moved to retry queue.')).toBeVisible();
  });

  test('family portal enforces dependent boundaries, signature authority, sharing review, and feedback queue', async ({ page }) => {
    await gotoScreen(page, 'family');
    await page.getByLabel('User').selectOption('user-elaine-carter');
    const panel = page.locator('.family-portal-panel');
    await expect(panel.getByText('Family Portal')).toBeVisible();
    await expect(panel.getByText('Emily Carter')).toBeVisible();
    await expect(panel.getByText('Jason Morris')).toBeVisible();

    await expect(panel.getByText('Approved goal progress')).toBeVisible();
    await expect(panel.getByText('Billing details hidden for this dependent')).not.toBeVisible();
    const emilySignature = panel.locator('.signature-row').filter({ hasText: 'ABA treatment plan consent' });
    await emilySignature.getByRole('button', { name: 'Sign' }).click();
    await expect(emilySignature.getByText('signed')).toBeVisible();
    await expect(panel.getByText('Signed form sent for staff review')).toBeVisible();

    await panel.locator('.family-dependent-button').filter({ hasText: 'Jason Morris' }).click();
    await expect(panel.getByText('Billing details hidden for this dependent')).toBeVisible();
    await expect(panel.getByText('Approved goal progress')).not.toBeVisible();
    await expect(panel.locator('.family-dependent-button.active span').first()).toHaveText('Temporary caregiver contact');
    await expect(panel.locator('.family-authority-row')).toContainText('signature, billing, care-updates, sharing');

    const jasonFeedback = panel.locator('.feedback-row').filter({ hasText: 'Schedule and transport' });
    await jasonFeedback.getByRole('button', { name: 'Submit' }).click();
    await expect(jasonFeedback.getByText('escalated')).toBeVisible();
    await expect(jasonFeedback.getByText(/FAM-FAM-FEEDBACK-JASON-ROUTE/)).toBeVisible();

    const jasonSharing = panel.locator('.sharing-row').filter({ hasText: 'Request school coordination view' });
    await jasonSharing.getByRole('button', { name: 'Request' }).click();
    await expect(jasonSharing.getByText('blocked')).toBeVisible();
    await expect(jasonSharing.getByText('Authority is limited or expired')).toBeVisible();
  });

  test('admin access management previews effective access, revokes sessions, and blocks risky role changes', async ({ page }) => {
    await gotoScreen(page, 'admin');
    await page.getByLabel('User').selectOption('user-raj-mehta');
    const panel = page.locator('.admin-access-panel');
    await expect(panel.getByText('Admin Access Management')).toBeVisible();
    await expect(panel.getByText('Maria Lopez')).toBeVisible();
    await expect(panel.getByText('David Chen')).toBeVisible();

    const maria = panel.locator('.admin-user-card').filter({ hasText: 'Maria Lopez' });
    await expect(maria.getByText('Would become toxic with Incident Closer')).toBeVisible();
    await maria.getByRole('button', { name: 'Preview Access' }).click();
    await expect(maria.getByText('resolved')).toBeVisible();
    await maria.locator('.admin-session-row').filter({ hasText: 'Chrome laptop' }).getByRole('button', { name: 'Revoke' }).click();
    await expect(maria.locator('.admin-session-row').filter({ hasText: 'Chrome laptop' }).getByText('revoked')).toBeVisible();

    await maria.getByRole('button', { name: 'Request Incident Closer' }).click();
    await expect(maria.locator('footer').getByText('Incident Closer', { exact: true })).toBeVisible();

    const raj = panel.locator('.admin-user-card').filter({ hasText: 'Raj Mehta' });
    await raj.getByRole('button', { name: 'Request Incident Closer' }).click();
    await expect(raj.locator('footer').getByText('blocked', { exact: true })).toBeVisible();
  });

  test('page family navigator renders documented sub-screens as operational rows', async ({ page }) => {
    await gotoScreen(page, 'workforce');
    const navigator = page.locator('.page-family-panel');
    await expect(navigator.getByText('Page Family Navigator')).toBeVisible();
    await expect(navigator.locator('.page-family-row')).toHaveCount(8);
    await expect(navigator.getByText('Credential Matrix')).toBeVisible();
    await expect(navigator.getByText('Review gate').first()).toBeVisible();
    await navigator.getByText('Credential Matrix').click();
    const drawer = page.locator('.drawer');
    await expect(page.getByRole('heading', { name: 'Credential Matrix' })).toBeVisible();
    await expect(drawer.getByText('Documented Page Family')).toBeVisible();
    await expect(drawer.getByText('Minimum necessary fields and scoped permissions are re-evaluated on open.')).toBeVisible();
    await page.getByRole('button', { name: 'Close detail' }).click();

    await gotoScreen(page, 'compliance');
    await expect(page.locator('.page-family-panel .page-family-row')).toHaveCount(9);
    await expect(page.locator('.page-family-panel').getByText('Evidence Packet Builder')).toBeVisible();
  });

  test('workflow runbook exposes concrete cross-module workflows and gates', async ({ page }) => {
    await gotoScreen(page, 'operations');
    await expect(page.getByText('Adult day daily journey with medication exception')).toBeVisible();
    await expect(page.getByText('Medication incident draft')).toBeVisible();
    await expect(page.getByText('Driver sees transport requirements only')).toBeVisible();

    await page.getByLabel('User').selectOption('user-raj-mehta');
    await page.getByLabel('Company').selectOption('tenant-brightpath');
    await expect(page.getByText('ABA intake to first billable session')).toBeVisible();
    await expect(page.getByText('AI session note draft')).toBeVisible();
    await expect(page.getByText('AI content remains draft until human review')).toBeVisible();
  });

  test('workflow runbook resolves blockers and records transition audit in UI', async ({ page }) => {
    await gotoScreen(page, 'operations');
    const adultDayRun = page.locator('.run-card').filter({ hasText: 'Adult day daily journey with medication exception' });
    await expect(adultDayRun.getByText('blocked').first()).toBeVisible();
    await adultDayRun.getByRole('button', { name: 'Resolve Blocker' }).click();
    await expect(adultDayRun.getByText('in-progress').first()).toBeVisible();
    await expect(adultDayRun.getByText('Blocker resolution audit')).toBeVisible();
    await expect(page.getByText('resolve-workflow-blocker')).toBeVisible();

    const transportRun = page.locator('.run-card').filter({ hasText: 'Transportation disruption and family ETA' });
    await transportRun.getByRole('button', { name: 'Advance' }).click();
    await expect(page.getByText('advance-workflow')).toBeVisible();
  });

  test('opens dedicated workflow detail page from the runbook', async ({ page }) => {
    await gotoScreen(page, 'operations');
    const adultDayRun = page.locator('.run-card').filter({ hasText: 'Adult day daily journey with medication exception' });
    await adultDayRun.getByRole('button', { name: 'Open Page' }).click();

    await expect(page).toHaveURL(/\/workflow\/run-adult-day-journey$/);
    await expect(page.getByText('Workflow Detail Page')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Adult day daily journey with medication exception' })).toBeVisible();
    await expect(page.getByText('Medication incident draft')).toBeVisible();
    await expect(page.getByText('Medication review requires nurse role')).toBeVisible();
    await expect(page.getByText('Voice quick report stores transcript and missing-field summary.')).toBeVisible();
  });

  test('dedicated workflow pages cover required seeded workflow families', async ({ page }) => {
    await gotoScreen(page, 'work');
    await page.getByLabel('User').selectOption('user-raj-mehta');

    const runs = [
      ['tenant-brightpath', 'run-aba-session', 'ABA intake to first billable session', 'RBT session data captured', 'AI session note draft', 'Target behavior data'],
      ['tenant-sunrise', 'run-adult-day-journey', 'Adult day daily journey with medication exception', 'Medication refusal captured', 'Family update draft', 'Medication refusal reason'],
      ['tenant-horizon', 'run-idd-shift', 'IDD residential shift and personal funds', 'Sync conflict detected', 'Personal funds SoD enforced', 'Personal funds receipt'],
      ['tenant-sunrise', 'run-transport-disruption', 'Transportation disruption and family ETA', 'Replacement candidates ranked', 'Credential and vehicle checks required', 'Replacement driver credential'],
      ['tenant-brightpath', 'run-billing-denial', 'Authorization and claim denial appeal', 'Denial simulated', 'AI appeal draft', 'Denial reason code'],
      ['tenant-sunrise', 'run-family-partner', 'Family and pharmacy partner coordination', 'Family receives privacy-safe update', 'Partner sees assigned transaction only', 'Recipient authority'],
      ['tenant-sunrise', 'run-template-publish', 'Template-first configuration publish', 'Customer attestation', 'Publish requires reauthentication', 'Customer attestation name'],
    ] as const;

    for (const [tenantId, runId, title, stepOrGate, artifactOrGate, fieldMarker] of runs) {
      await page.locator('.nav').getByRole('button', { name: /My Work/ }).click();
      await page.getByLabel('Company').selectOption(tenantId);
      await page.locator('.run-card').filter({ hasText: title }).getByRole('button', { name: 'Open Page' }).click();
      await expect(page.getByText('Workflow Detail Page')).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`/workflow/${runId}$`));
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
      const detail = page.locator('.workflow-detail');
      await expect(detail.getByText(stepOrGate, { exact: true })).toBeVisible();
      await expect(detail.getByText(artifactOrGate, { exact: true })).toBeVisible();
      await expect(detail.locator('label').filter({ hasText: fieldMarker }).locator('input')).toBeVisible();
      await expect(page.getByText('Offline / Sync')).toBeVisible();
      await expect(page.getByText('AI / Voice')).toBeVisible();
    }
  });

  test('workflow detail action controls save drafts and enforce submit gates', async ({ page }) => {
    await gotoScreen(page, 'work');
    await page.getByLabel('User').selectOption('user-raj-mehta');

    await page.getByLabel('Company').selectOption('tenant-sunrise');
    await page.locator('.run-card').filter({ hasText: 'Family and pharmacy partner coordination' }).getByRole('button', { name: 'Open Page' }).click();
    await expect(page.getByText('Workflow Detail Page')).toBeVisible();
    await page.locator('label').filter({ hasText: 'Recipient authority' }).locator('input').fill('Priya Smith authorized for refill and care updates');
    await page.locator('label').filter({ hasText: 'Outcome' }).locator('select').selectOption('draft-saved');
    await page.locator('label').filter({ hasText: 'Required note' }).locator('input').fill('Partner transaction reviewed with minimum necessary family content.');
    await page.getByRole('button', { name: 'Save Draft' }).click();
    await expect(page.locator('.workflow-detail').getByText('Workflow action draft: Draft Saved')).toBeVisible();
    await expect(page.locator('.workflow-detail').getByText('Field Edit History')).toBeVisible();
    await expect(page.locator('.workflow-detail').getByText('Priya Smith authorized for refill and care updates')).toBeVisible();
    await expect(page.getByText('save-workflow-draft')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();
    await expect(page.locator('label').filter({ hasText: 'Submit Gate' }).locator('input')).toHaveValue(/Missing permission family\.access/);

    await page.locator('.nav').getByRole('button', { name: /My Work/ }).click();
    await page.locator('.run-card').filter({ hasText: 'Template-first configuration publish' }).getByRole('button', { name: 'Open Page' }).click();
    await page.locator('label').filter({ hasText: 'Customer attestation name' }).locator('input').fill('');
    await expect(page.locator('label').filter({ hasText: 'Submit Gate' }).locator('input')).toHaveValue('Required workflow fields must be completed before submit.');
    await page.locator('label').filter({ hasText: 'Customer attestation name' }).locator('input').fill('Raj Mehta for Sunrise demo configuration');
    await expect(page.locator('label').filter({ hasText: 'Submit Gate' }).locator('input')).toHaveValue('Step-up reauthentication required before submit.');
    await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();
    await page.getByRole('button', { name: 'Reauthenticate' }).click();
    await expect(page.getByText('Reauthenticated in current session')).toBeVisible();
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator('.workflow-detail').getByText('Workflow submit audit: Reauthenticated')).toBeVisible();
    await expect(page.getByText('submit-workflow-action')).toBeVisible();
    await expect(page.locator('.workflow-detail-head b')).toHaveText('complete');
  });

  test('workflow detail route enforces persona tenant scope', async ({ page }) => {
    await gotoScreen(page, 'work');
    await page.goto('/workflow/run-aba-session', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/work$/);
    await expect(page.getByRole('heading', { name: 'My Work' })).toBeVisible();
  });

  test('documents, storage outage, malware rejection, AI and voice review states are visible', async ({ page }) => {
    await gotoScreen(page, 'documents');
    const resilience = page.locator('.resilience-panel');
    await expect(page.getByText('Documents, AI, Voice Resilience')).toBeVisible();
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'refusal-evidence.jpg' }).locator('b')).toHaveText('queued');
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'malware-test-file.pdf' }).locator('b')).toHaveText('rejected');
    await expect(resilience.locator('.resilience-row').filter({ hasText: 'Medication refusal incident summary' })).toContainText('Nurse review required');

    await gotoScreen(page, 'configuration');
    const configResilience = page.locator('.resilience-panel');
    await expect(configResilience.locator('.resilience-row').filter({ hasText: 'Voice command confirmation' })).toContainText('Reauthentication before publish');
  });

  test('offline and draft recovery states are visible and preserved in drawer', async ({ page }) => {
    await gotoScreen(page, 'operations');
    await page.getByRole('button', { name: 'Offline' }).click();

    await expect(page.getByText('Waiting to sync')).toBeVisible();
    await expect(page.getByText('Offline mode: local draft preserved; final submit blocked until sync.')).toBeVisible();

    await page.getByRole('button', { name: /John Smith medication refusal incident/ }).click();
    await expect(page.getByRole('heading', { name: 'John Smith medication refusal incident' })).toBeVisible();
    await expect(page.getByText('Saved securely on this device; sync pending.')).toBeVisible();
    await expect(page.getByText('Medical follow-up confirmation')).toBeVisible();
  });

  test('creates and recovers an IndexedDB local draft through page reload', async ({ page }) => {
    await gotoScreen(page, 'operations');
    await page.getByRole('button', { name: 'Offline' }).click();
    await page.getByRole('button', { name: 'Create local recovery draft' }).click();

    await expect(page.getByRole('heading', { name: 'Local Daily Ops draft' })).toBeVisible();
    await expect(page.getByText('Sync before final submit')).toBeVisible();
    await page.getByRole('button', { name: 'Close detail' }).click();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByText('IndexedDB ready')).toBeVisible();
    await expect(page.getByRole('button', { name: /Local Daily Ops draft/ })).toBeVisible();
  });

  test('replays queued local draft sync once connectivity returns', async ({ page }) => {
    await gotoScreen(page, 'transport');
    await page.getByRole('button', { name: 'Offline' }).click();
    await page.getByRole('button', { name: 'Create local recovery draft' }).click();
    await expect(page.getByText('Sync before final submit')).toBeVisible();
    await page.getByRole('button', { name: 'Close detail' }).click();

    await expect(page.getByText(/1 queued sync/)).toBeVisible();
    await page.getByRole('button', { name: 'Offline' }).click();
    await page.getByRole('button', { name: 'Sync local drafts' }).click();

    await expect(page.getByText(/0 queued sync/)).toBeVisible();
    await page.getByRole('button', { name: /Local Transport draft/ }).click();
    await expect(page.locator('.drawer dl div').filter({ hasText: 'Status' }).locator('dd')).toHaveText('synced');
    await expect(page.getByText('Sync queue replayed')).toBeVisible();
  });

  test('resolves a draft conflict by merge review before sync', async ({ page }) => {
    await gotoScreen(page, 'operations');
    await page.getByRole('button', { name: 'Simulate draft conflict' }).click();

    await expect(page.getByRole('heading', { name: 'Conflict Daily Ops draft' })).toBeVisible();
    await expect(page.getByText('Server version changed before sync')).toBeVisible();
    await page.getByRole('button', { name: 'Close detail' }).click();
    await expect(page.getByText(/1 conflicts/)).toBeVisible();

    await page.getByRole('button', { name: 'Resolve conflicts' }).click();
    await expect(page.getByText(/0 conflicts/)).toBeVisible();
    await expect(page.getByText(/1 queued sync/)).toBeVisible();

    await page.getByRole('button', { name: 'Sync local drafts' }).click();
    await expect(page.getByText(/0 queued sync/)).toBeVisible();
    await page.getByRole('button', { name: /Conflict Daily Ops draft/ }).click();
    await expect(page.locator('.drawer dl div').filter({ hasText: 'Status' }).locator('dd')).toHaveText('synced');
    await expect(page.getByText('Conflict resolved with merge review')).toBeVisible();
    await expect(page.getByText('Sync queue replayed')).toBeVisible();
  });

  test('search filters dense participant records and opens participant detail with alerts and privacy text', async ({ page }) => {
    await gotoScreen(page, 'participants');

    await page.getByPlaceholder('Search people, tasks, claims, routes...').fill('John Smith');
    await expect(page.locator('.responsive-table').getByText('John Smith', { exact: true })).toBeVisible();
    await expect(page.getByText('Mary Johnson')).toHaveCount(0);

    await page.locator('.responsive-table').getByText('John Smith', { exact: true }).click();
    await expect(page.getByRole('heading', { name: 'John Smith' })).toBeVisible();
    await expect(page.getByText('Medication refusal draft · Fall risk')).toBeVisible();
    await expect(page.getByText('Driver sees transport minimum necessary only')).toBeVisible();
  });

  test('mobile layout exposes high-frequency navigation, cards, and guided actions without horizontal table dependency', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile-only composition check');

    await gotoScreen(page, 'transport');
    await expect(page.getByRole('heading', { name: 'Transport' })).toBeVisible();
    await expect(page.locator('.nav')).toBeVisible();
    await expect(page.locator('.trow').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'View eligible replacements' })).toBeVisible();
    await expect(page.locator('.thead')).toBeHidden();
  });

  test('wide desktop density shows many records and compact vertical budget', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) < 1900, 'wide desktop density check');

    await gotoScreen(page, 'participants');
    const visibleRows = await page.locator('.trow').evaluateAll((rows) =>
      rows.filter((row) => {
        const box = row.getBoundingClientRect();
        return box.top >= 0 && box.bottom <= window.innerHeight;
      }).length,
    );
    expect(visibleRows).toBeGreaterThanOrEqual(15);

    const headerBottom = await page.locator('.status-strip').evaluate((node) => node.getBoundingClientRect().bottom);
    expect(headerBottom).toBeLessThanOrEqual(170);
  });
});
