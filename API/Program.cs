var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();
app.UseCors();

var seed = DemoSeed.Build();
var seedLock = new object();

app.MapGet("/", () => Results.Ok(new
{
    name = "Unified Care Operations API",
    demoClock = "2026-07-23T08:00:00-04:00",
    structure = "Tenant/Company -> Facility -> optional program workspace",
    endpoints = new[] { "/api/lookups", "/api/tenants", "/api/facilities", "/api/participants", "/api/work-items", "/api/operations/{category}", "/api/drafts", "/api/template-setups", "/api/template-setups/{id}/validate", "/api/template-setups/{id}/publish", "/api/failure-simulations", "/api/morning-briefs", "/api/morning-briefs/{id}/generate", "/api/morning-briefs/{id}/recommendations/{recommendationId}/accept", "/api/morning-briefs/{id}/recommendations/{recommendationId}/mark-incorrect", "/api/secure-threads", "/api/secure-threads/{id}/preview", "/api/secure-threads/{id}/send", "/api/partner-requests", "/api/partner-requests/{id}/accept", "/api/partner-requests/{id}/clarify", "/api/partner-requests/{id}/reconcile", "/api/family-portals", "/api/family-portals/{id}/dependents/{participantId}/select", "/api/family-portals/{id}/signatures/{signatureId}/sign", "/api/family-portals/{id}/feedback/{feedbackId}/submit", "/api/family-portals/{id}/sharing/{sharingId}/request", "/api/admin/users", "/api/admin/users/{id}/preview", "/api/admin/users/{id}/sessions/{sessionId}/revoke", "/api/admin/users/{id}/role-change", "/api/scenarios", "/api/screen-specs", "/api/screen-specs/{screenId}", "/api/screen-pages", "/api/workflow-runs/{id}", "/api/workflow-runs/{id}/action", "/api/workflow-field-edits", "/api/audit", "/api/access/evaluate", "/api/summary" }
}));

app.MapGet("/api/lookups", () => seed.Lookups);
app.MapGet("/api/auth/dev-users", () => seed.AuthUsers.Select(user => new DevAuthUserDto(
    user.DisplayName,
    user.Email,
    user.Password,
    seed.Tenants.FirstOrDefault(tenant => tenant.Id == user.TenantId)?.Code ?? "TENANT",
    seed.Tenants.FirstOrDefault(tenant => tenant.Id == user.TenantId)?.Name ?? "Tenant",
    user.RoleSummary,
    user.DemoOnly)));
app.MapPost("/api/auth/login", (LoginRequest request) =>
{
    lock (seedLock)
    {
        var authUser = seed.AuthUsers.FirstOrDefault(user =>
            string.Equals(user.Email, request.Email.Trim(), StringComparison.OrdinalIgnoreCase) &&
            user.Password == request.Password);
        if (authUser is null) return Results.BadRequest(new { message = "Invalid email or password." });
        return Results.Ok(BuildAuthSession(authUser, seed));
    }
});
app.MapPost("/api/auth/forgot-password", (ForgotPasswordRequest request) =>
{
    lock (seedLock)
    {
        var authUser = seed.AuthUsers.FirstOrDefault(user =>
            string.Equals(user.Email, request.Email.Trim(), StringComparison.OrdinalIgnoreCase));
        if (authUser is null) return Results.NotFound(new { message = "No account was found for that email." });
        var temporaryPassword = $"Temp{DateTime.UtcNow:HHmmss}!";
        authUser.Password = temporaryPassword;
        return Results.Ok(new { message = "Temporary password issued for the development environment.", temporaryPassword });
    }
});
app.MapPost("/api/auth/register-company", (RegisterCompanyRequest request) =>
{
    lock (seedLock)
    {
        var normalizedTenantCode = request.TenantCode.Trim().ToUpperInvariant();
        var normalizedEmail = request.OwnerEmail.Trim().ToLowerInvariant();
        if (string.IsNullOrWhiteSpace(request.CompanyLegalName) || string.IsNullOrWhiteSpace(normalizedTenantCode) || string.IsNullOrWhiteSpace(normalizedEmail) || string.IsNullOrWhiteSpace(request.Password))
        {
            return Results.BadRequest(new { message = "Company, tenant code, owner email, and password are required." });
        }
        if (seed.Tenants.Any(tenant => tenant.Code.Equals(normalizedTenantCode, StringComparison.OrdinalIgnoreCase)))
        {
            return Results.BadRequest(new { message = $"Tenant code {normalizedTenantCode} is already in use." });
        }
        if (seed.AuthUsers.Any(user => user.Email.Equals(normalizedEmail, StringComparison.OrdinalIgnoreCase)))
        {
            return Results.BadRequest(new { message = $"Email {normalizedEmail} is already registered." });
        }

        var tenantId = $"tenant-{Slug(normalizedTenantCode)}";
        var ownerUserId = $"user-{Slug($"{request.OwnerFirstName} {request.OwnerLastName}")}";
        var facilityId = $"facility-{Slug(normalizedTenantCode)}-main";
        var facilityCode = $"{normalizedTenantCode}-01";
        var ownerName = $"{request.OwnerFirstName.Trim()} {request.OwnerLastName.Trim()}".Trim();
        var permissions = new[]
        {
            "work.view", "company.view", "company.manage", "people.view", "intake.view", "intake.edit",
            "scheduling.view", "transport.dispatch", "medication.review", "incident.triage", "incident.report",
            "capa.manage", "billing.view", "documents.view", "partner.manage", "family.access", "reports.view",
            "plans.view", "services.manage", "workforce.view", "notifications.manage", "compliance.view",
            "configuration.publish", "users.manage", "ai.use"
        };

        seed.Tenants.Add(new Tenant(tenantId, normalizedTenantCode, request.CompanyLegalName.Trim(), "enterprise"));
        seed.Facilities.Add(new Facility(
            facilityId,
            tenantId,
            $"org-{Slug(normalizedTenantCode)}",
            facilityCode,
            $"{request.CompanyLegalName.Trim()} Main Facility",
            "multi-service-care-center",
            120,
            [$"fp-{facilityId}"]));
        seed.AuthUsers.Add(new AuthUser(ownerUserId, ownerUserId, tenantId, ownerName, normalizedEmail, request.Password, "Super admin / company owner", false, permissions));
        seed.AdminAccessProfiles.Add(new AdminAccessProfile(
            ownerUserId,
            tenantId,
            ownerName,
            normalizedEmail,
            "active",
            ["Super Admin", "Company Owner"],
            ["All company facilities"],
            permissions.Length,
            "required",
            "Never",
            [new("effective-preview", "Effective access preview current", "important", false)],
            [],
            null));
        DemoSeed.Permissions[ownerUserId] = permissions;

        var authUser = seed.AuthUsers[^1];
        return Results.Ok(new { session = BuildAuthSession(authUser, seed) });
    }
});
app.MapGet("/api/tenants", () => seed.Tenants);
app.MapGet("/api/facilities", (string? tenantId) => seed.Facilities.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/participants", (string? tenantId, string? q) =>
{
    var rows = seed.Participants.Where(x => tenantId is null || x.TenantId == tenantId);
    if (!string.IsNullOrWhiteSpace(q))
    {
        rows = rows.Where(x => x.LegalName.Contains(q, StringComparison.OrdinalIgnoreCase) || x.Identifier.Contains(q, StringComparison.OrdinalIgnoreCase));
    }
    return rows.Take(250);
});
app.MapGet("/api/work-items", (string? tenantId) => seed.WorkItems.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/drafts", (string? tenantId) => seed.Drafts.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/template-setups", (string? tenantId) => seed.TemplateSetups.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/failure-simulations", () => seed.FailureSimulations);
app.MapGet("/api/morning-briefs", (string? tenantId) => seed.MorningBriefs.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/secure-threads", (string? tenantId) => seed.SecureThreads.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/partner-requests", (string? tenantId) => seed.PartnerRequests.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/family-portals", (string? tenantId, string? familyUserId) => seed.FamilyPortals.Where(x => (tenantId is null || x.TenantId == tenantId) && (familyUserId is null || x.FamilyUserId == familyUserId)));
app.MapGet("/api/admin/users", (string? tenantId) => seed.AdminAccessProfiles.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/participant-management", (string? tenantId) => seed.ParticipantManagement.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/intake-configurations", (string? tenantId, string? facilityId) =>
    seed.IntakeConfigurations.Where(x => (tenantId is null || x.TenantId == tenantId) && (facilityId is null || x.FacilityId == facilityId)));
app.MapPost("/api/intake-configurations/{id}/validate", (string id) =>
{
    lock (seedLock)
    {
        var index = seed.IntakeConfigurations.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The intake configuration was not found.", false));
        var config = seed.IntakeConfigurations[index];
        var enabledChannels = config.ReferralChannels.Count(item => item.Enabled);
        var referralDocs = config.RequiredDocuments.Count(item => item.Stage == "referral" && item.Required);
        var hardStops = config.DuplicateRules.Count(item => item.Enabled && item.Threshold == "hard-stop");
        var enrollmentOwners = config.StagePolicies.Count(item => item.Stage == "Enrollment" && !string.IsNullOrWhiteSpace(item.OwnerRole));
        var findings = config.ValidationFindings.Select(finding => finding.Code switch
        {
            "channel-required" => finding with { Resolved = enabledChannels > 0 },
            "document-gate" => finding with { Resolved = referralDocs > 0 },
            "duplicate-hard-stop" => finding with { Resolved = hardStops > 0 },
            "enrollment-owner" => finding with { Resolved = enrollmentOwners > 0 },
            _ => finding
        }).ToArray();
        var validated = findings.All(item => item.Resolved);
        var updated = config with
        {
            ModuleStatus = validated ? "validated" : "draft",
            ValidationFindings = findings,
            EffectiveSummary =
            [
                $"{enabledChannels} referral channels are active for {seed.Facilities.FirstOrDefault(f => f.Id == config.FacilityId)?.Name ?? config.FacilityId}.",
                $"{config.RequiredDocuments.Count(item => item.Required)} required documents govern referral, eligibility, and enrollment movement.",
                $"{config.DuplicateRules.Count(item => item.Enabled)} duplicate rules are active with {hardStops} hard-stop controls.",
                $"{config.RoutingBundles.Length} routing bundles govern intake queue escalation and ownership.",
                $"Waitlist policy uses {config.WaitlistPolicy.PrioritizationModel} with {config.WaitlistPolicy.HoldDays} day hold windows.",
                $"Enrollment revalidation is {(config.EnrollmentPolicy.RevalidateBeforeEnrollment ? "required" : "not required")} before final conversion."
            ]
        };
        seed.IntakeConfigurations[index] = updated;
        return Results.Ok(updated);
    }
});
app.MapPost("/api/intake-configurations/{id}/publish", (string id, TemplatePublishRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.IntakeConfigurations.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The intake configuration was not found.", false));
        var config = seed.IntakeConfigurations[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("configuration.publish")) return Results.Json(new ApiError("permission-denied", "configuration.publish is required to publish intake configuration.", true), statusCode: StatusCodes.Status403Forbidden);
        if (config.ModuleStatus != "validated") return Results.BadRequest(new ApiError("validation-required", "Intake configuration must validate before publish.", false));
        var at = DateTimeOffset.UtcNow.ToString("O");
        var updated = config with
        {
            ModuleStatus = "published",
            EffectiveSummary =
            [
                .. config.EffectiveSummary,
                $"Published by {request.PersonaId} at {at}.",
                "Published state now governs intake pipeline, waitlist, eligibility, and enrollment behavior."
            ]
        };
        seed.IntakeConfigurations[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-intake-publish-{seed.AuditEvents.Count + 1}", config.TenantId, request.PersonaId, "publish-intake-configuration", "intake-configuration", config.Id, "Configuration publish authority", "allowed", at, $"Published intake configuration for {config.FacilityId}."));
        seed.WorkItems.Insert(0, new WorkItem($"work-intake-effective-{seed.WorkItems.Count + 1}", config.TenantId, config.FacilityId, "Effective intake configuration published", "task", "normal", "Now", request.PersonaId, "Intake governance", "Published intake rules changed facility intake behavior.", "Inspect effective intake values", ["Configuration Admin", "Intake Coordinator"]));
        return Results.Ok(updated);
    }
});
app.MapGet("/api/storage-items", (string? tenantId) => seed.StorageItems.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/ai-voice-jobs", (string? tenantId) => seed.AiVoiceJobs.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/scenarios", (string? tenantId) => seed.Scenarios.Where(x => tenantId is null || x.TenantId == tenantId));
app.MapGet("/api/screen-specs", () => new
{
    screenCount = seed.ScreenSpecs.Count,
    pageFamilyCount = seed.ScreenSpecs.Sum(x => x.PageFamilies.Length),
    componentFamilyCount = seed.ScreenSpecs.Sum(x => x.ComponentFamilies.Length),
    requiredPasses = new[] { "UI", "UX", "Ease", "Validation", "Security", "Recovery" },
    screens = seed.ScreenSpecs
});
app.MapGet("/api/screen-specs/{screenId}", (string screenId) =>
{
    var spec = seed.ScreenSpecs.FirstOrDefault(x => x.ScreenId == screenId);
    return spec is null ? Results.NotFound(new ApiError("not-found", "The governed screen spec was not found.", false)) : Results.Ok(spec);
});
app.MapGet("/api/screen-pages", (string? screenId) =>
{
    var statuses = new[] { "ready", "review", "draft", "blocked" };
    var specs = seed.ScreenSpecs.Where(x => screenId is null || x.ScreenId == screenId);
    return specs.SelectMany(spec => spec.PageFamilies.Select((page, index) => new ScreenPageFamily(
        $"{spec.ScreenId}-{Slug(page)}",
        spec.ScreenId,
        ToTitle(page),
        $"{spec.RouteFamily}/{Slug(page)}",
        spec.PrimaryPermission,
        spec.MobileMode,
        statuses[index % statuses.Length],
        index % 3 == 0 ? spec.ValidationPass : index % 3 == 1 ? "Draft save is looser than submit validation." : "Stale record/version is rechecked before final action.",
        index % 2 == 0 ? spec.SecurityPass : "Minimum necessary fields and scoped permissions are re-evaluated on open.",
        index % 4 == 0 ? "Open workspace" : index % 4 == 1 ? "Review gate" : index % 4 == 2 ? "Resume draft" : "Audit access"))).ToArray();
});
app.MapGet("/api/workflow-runs", (string? tenantId) =>
{
    lock (seedLock) return seed.WorkflowRuns.Where(x => tenantId is null || x.TenantId == tenantId).ToArray();
});
app.MapGet("/api/workflow-runs/{id}", (string id) =>
{
    var run = seed.WorkflowRuns.FirstOrDefault(x => x.Id == id);
    return run is null ? Results.NotFound(new ApiError("not-found", "The workflow run was not found.", false)) : Results.Ok(run);
});
app.MapGet("/api/workflow-field-edits", (string? runId, string? tenantId) =>
{
    lock (seedLock) return seed.WorkflowFieldEdits.Where(x => (runId is null || x.RunId == runId) && (tenantId is null || x.TenantId == tenantId)).ToArray();
});
app.MapPost("/api/workflow-runs/{id}/advance", (string id) =>
{
    lock (seedLock)
    {
        var run = seed.WorkflowRuns.FirstOrDefault(x => x.Id == id);
        if (run is null) return Results.NotFound(new ApiError("not-found", "The workflow run was not found.", false));
        if (run.Status is "blocked" or "complete") return Results.BadRequest(new ApiError("workflow-blocked", "Resolve blockers before advancing this workflow.", false));

        run.Status = "in-progress";
        run.CurrentStep = Math.Min(run.CurrentStep + 1, run.Steps.Length - 1);
        for (var i = 0; i < run.Steps.Length; i++)
        {
            run.Steps[i].State = i < run.CurrentStep ? "done" : i == run.CurrentStep ? "current" : run.Steps[i].State;
        }
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-api-advance-{seed.AuditEvents.Count + 1}", run.TenantId, "api-demo-user", "advance-workflow", "workflow-run", run.Id, "API workflow authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), $"Advanced {run.Name}"));
        return Results.Ok(run);
    }
});
app.MapPost("/api/workflow-runs/{id}/resolve-blocker", (string id) =>
{
    lock (seedLock)
    {
        var run = seed.WorkflowRuns.FirstOrDefault(x => x.Id == id);
        if (run is null) return Results.NotFound(new ApiError("not-found", "The workflow run was not found.", false));
        run.Status = "in-progress";
        var blocked = Array.FindIndex(run.Steps, x => x.State == "blocked");
        if (blocked >= 0)
        {
            run.CurrentStep = blocked;
            run.Steps[blocked].State = "current";
        }
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-api-blocker-{seed.AuditEvents.Count + 1}", run.TenantId, "api-demo-user", "resolve-workflow-blocker", "workflow-run", run.Id, "API workflow authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), $"Resolved blocker for {run.Name}"));
        return Results.Ok(run);
    }
});
app.MapPost("/api/workflow-runs/{id}/action", (string id, WorkflowActionRequest request) =>
{
    lock (seedLock)
    {
        var run = seed.WorkflowRuns.FirstOrDefault(x => x.Id == id);
        if (run is null) return Results.NotFound(new ApiError("not-found", "The workflow run was not found.", false));
        if (string.IsNullOrWhiteSpace(request.Note)) return Results.BadRequest(new ApiError("validation-required", "A workflow action note is required.", false));
        var fields = request.Fields ?? [];
        var missingFields = fields.Where(x => x.Required && string.IsNullOrWhiteSpace(x.Value)).Select(x => x.Label).ToArray();
        if (missingFields.Length > 0) return Results.BadRequest(new ApiError("field-validation-required", $"Required workflow fields are missing: {string.Join(", ", missingFields)}.", false));

        var outcome = seed.Lookups.LookupValues.FirstOrDefault(x => x.LookTypeId == "lt-workflow-outcome" && x.Code == request.OutcomeCode)?.Label ?? request.OutcomeCode;
        var result = request.Submit ? "allowed" : "drafted";
        var action = request.Submit ? "submit-workflow-action" : "save-workflow-draft";
        var edits = fields.Select((field, index) => new WorkflowFieldEdit(
            $"wf-edit-api-{seed.WorkflowFieldEdits.Count + index + 1}",
            run.TenantId,
            run.Id,
            field.Label,
            seed.WorkflowFieldEdits.FirstOrDefault(x => x.RunId == run.Id && x.FieldLabel == field.Label)?.NewValue ?? "Seeded value",
            field.Value.Trim(),
            "api-demo-user",
            request.Submit ? "submit" : "save-draft",
            DateTimeOffset.UtcNow.ToString("O"))).ToArray();
        seed.WorkflowFieldEdits.InsertRange(0, edits);
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-api-action-{seed.AuditEvents.Count + 1}", run.TenantId, "api-demo-user", action, "workflow-run", run.Id, "API workflow authority", result, DateTimeOffset.UtcNow.ToString("O"), $"{outcome}: {request.Note.Trim()} ({fields.Length} fields)"));

        return Results.Ok(run with
        {
            Status = request.Submit && run.Status == "ready-for-review" ? "complete" : run.Status,
            Artifacts = [new WorkflowArtifact($"{(request.Submit ? "Workflow submit audit" : "Workflow action draft")}: {outcome}", request.Submit ? "audit" : "draft", "available"), .. run.Artifacts]
        });
    }
});
app.MapPost("/api/template-setups/{id}/validate", (string id) =>
{
    lock (seedLock)
    {
        var index = seed.TemplateSetups.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The template setup was not found.", false));
        var setup = seed.TemplateSetups[index];
        var missingRequired = setup.Answers.Where(x => x.Required && string.IsNullOrWhiteSpace(x.Answer)).Select(x => x.Code).ToArray();
        var hasConflict = setup.SelectedPacks.Contains("Transportation") && setup.SelectedPacks.Contains("Home EVV");
        var findings = setup.ValidationFindings.Select(finding => finding.Code switch
        {
            "required-answers" => finding with { Resolved = missingRequired.Length == 0 },
            "pack-conflict" => finding with { Resolved = !hasConflict },
            "role-device-preview" => finding with { Resolved = setup.RolePreview.Length > 0 && setup.DevicePreview.Length > 0 },
            _ => finding
        }).ToArray();
        var updated = setup with { Status = missingRequired.Length == 0 && !hasConflict ? "validated" : "draft", ValidationFindings = findings };
        seed.TemplateSetups[index] = updated;
        return Results.Ok(updated);
    }
});
app.MapPost("/api/template-setups/{id}/publish", (string id, TemplatePublishRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.TemplateSetups.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The template setup was not found.", false));
        var setup = seed.TemplateSetups[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("configuration.publish")) return Results.Json(new ApiError("permission-denied", "configuration.publish is required to publish template setup.", true), statusCode: StatusCodes.Status403Forbidden);
        if (setup.Status == "published") return Results.Ok(setup);
        if (setup.Status != "validated") return Results.BadRequest(new ApiError("validation-required", "Template setup must validate before publish.", false));
        var at = DateTimeOffset.UtcNow.ToString("O");
        var updated = setup with
        {
            Status = "published",
            AttestedBy = request.PersonaId,
            PublishedAt = at,
            EffectiveSummary =
            [
                $"Template {setup.SelectedTemplateId} published to {setup.FacilityId}.",
                $"{setup.SelectedPacks.Length} capability packs enabled for selected program workspace.",
                "Role/device previews became effective for navigation and permission checks.",
                "Effective configuration inspector ready.",
                "Published template changed facility/program workspace behavior.",
                "Effective configuration inspector snapshot retained."
            ]
        };
        seed.TemplateSetups[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-template-publish-{seed.AuditEvents.Count + 1}", setup.TenantId, request.PersonaId, "publish-template-setup", "template-setup", setup.Id, "Configuration publish authority", "allowed", at, $"Published template setup with {setup.SelectedPacks.Length} packs."));
        seed.WorkItems.Insert(0, new WorkItem($"work-template-effective-{seed.WorkItems.Count + 1}", setup.TenantId, setup.FacilityId, "Effective configuration inspector ready", "task", "normal", "Now", "Raj Mehta", "Configuration setup", "Published template changed facility/program workspace behavior.", "Inspect effective values", ["Configuration Admin", "Facility Administrator"]));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/morning-briefs/{id}/generate", (string id) =>
{
    lock (seedLock)
    {
        var index = seed.MorningBriefs.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The morning brief was not found.", false));
        var brief = seed.MorningBriefs[index] with { Status = "generated", GeneratedAt = DateTimeOffset.UtcNow.ToString("O") };
        seed.MorningBriefs[index] = brief;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-morning-brief-{seed.AuditEvents.Count + 1}", brief.TenantId, "api-demo-user", "generate-morning-brief", "morning-brief", brief.Id, "Analytics authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), "Generated deterministic morning brief facts and statistical signals."));
        return Results.Ok(brief);
    }
});
app.MapPost("/api/morning-briefs/{id}/recommendations/{recommendationId}/accept", (string id, string recommendationId) =>
{
    lock (seedLock)
    {
        var index = seed.MorningBriefs.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The morning brief was not found.", false));
        var brief = seed.MorningBriefs[index];
        var rec = brief.Recommendations.FirstOrDefault(x => x.Id == recommendationId);
        if (rec is null) return Results.NotFound(new ApiError("not-found", "The recommendation was not found.", false));
        var draftId = rec.DraftWorkItemId ?? $"work-brief-draft-{seed.WorkItems.Count + 1}";
        var recommendations = brief.Recommendations.Select(item => item.Id == recommendationId ? item with { Status = "accepted-as-draft", DraftWorkItemId = draftId } : item).ToArray();
        var updated = brief with { Recommendations = recommendations };
        seed.MorningBriefs[index] = updated;
        if (!seed.WorkItems.Any(x => x.Id == draftId))
        {
            seed.WorkItems.Insert(0, new WorkItem(draftId, brief.TenantId, "facility-sun-trenton", $"Draft from morning brief: {rec.Title}", "recommendation", rec.RiskLevel, "Today", "Raj Mehta", "Analytics morning brief", rec.Rationale, "Review draft task", ["Analytics recommendation accepted", "Human review required"]));
        }
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-brief-accept-{seed.AuditEvents.Count + 1}", brief.TenantId, "api-demo-user", "accept-morning-brief-recommendation", "morning-brief-recommendation", recommendationId, "Analytics authority", "drafted", DateTimeOffset.UtcNow.ToString("O"), $"Accepted recommendation as draft task {draftId}."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/morning-briefs/{id}/recommendations/{recommendationId}/mark-incorrect", (string id, string recommendationId) =>
{
    lock (seedLock)
    {
        var index = seed.MorningBriefs.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The morning brief was not found.", false));
        var brief = seed.MorningBriefs[index];
        if (!brief.Recommendations.Any(x => x.Id == recommendationId)) return Results.NotFound(new ApiError("not-found", "The recommendation was not found.", false));
        var updated = brief with { Recommendations = brief.Recommendations.Select(item => item.Id == recommendationId ? item with { Status = "marked-incorrect" } : item).ToArray() };
        seed.MorningBriefs[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-brief-incorrect-{seed.AuditEvents.Count + 1}", brief.TenantId, "api-demo-user", "mark-morning-brief-recommendation-incorrect", "morning-brief-recommendation", recommendationId, "Analytics authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), "Recommendation disposition updated to marked-incorrect."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/secure-threads/{id}/preview", (string id, SecureThreadActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.SecureThreads.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The secure communication thread was not found.", false));
        var thread = seed.SecureThreads[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("notifications.manage")) return Results.Json(new ApiError("permission-denied", "notifications.manage is required to preview secure messages.", true), statusCode: StatusCodes.Status403Forbidden);
        var findings = thread.ValidationFindings.Select(finding => finding.Code is "recipient-authority" or "privacy-preview" or "preference-policy" ? finding with { Resolved = true } : finding).ToArray();
        var message = new SecureCommunicationMessage("api-demo-user", thread.PrivacyPreview, DateTimeOffset.UtcNow.ToString("O"), true);
        var updated = thread with { Status = "previewed", ValidationFindings = findings, Messages = [message, .. thread.Messages] };
        seed.SecureThreads[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-secure-preview-{seed.AuditEvents.Count + 1}", thread.TenantId, request.PersonaId, "preview-secure-message", "secure-communication-thread", thread.Id, "Notifications authority", "drafted", DateTimeOffset.UtcNow.ToString("O"), "Generated minimum-necessary privacy preview before external delivery."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/secure-threads/{id}/send", (string id, SecureThreadActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.SecureThreads.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The secure communication thread was not found.", false));
        var thread = seed.SecureThreads[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("notifications.manage")) return Results.Json(new ApiError("permission-denied", "notifications.manage is required to send secure messages.", true), statusCode: StatusCodes.Status403Forbidden);
        var unresolved = thread.ValidationFindings.Where(x => x.Code != "disclosure-audit" && !x.Resolved).Select(x => x.Code).ToArray();
        if (unresolved.Length > 0) return Results.BadRequest(new ApiError("validation-required", $"Secure message must be previewed before send: {string.Join(", ", unresolved)}.", false));

        var pushFailed = thread.PreferredChannel == "push" && request.PushDeliveryFailure;
        var smsFailed = (thread.PreferredChannel == "sms" || (pushFailed && thread.FallbackChannel == "sms")) && request.SmsDeliveryFailure;
        var status = smsFailed ? "escalated" : pushFailed ? "queued" : "delivered";
        var channel = pushFailed ? thread.FallbackChannel : thread.PreferredChannel;
        var disclosure = new SecureCommunicationDisclosure($"disc-{thread.Id}-{seed.AuditEvents.Count + 1}", DateTimeOffset.UtcNow.ToString("O"), request.PersonaId, channel, true, thread.RecipientAuthority, $"mn-{thread.PrivacyPreview.Length}-{thread.Id}");
        var events = new List<SecureCommunicationDeliveryEvent>
        {
            new(DateTimeOffset.UtcNow.ToString("O"), thread.PreferredChannel, pushFailed || smsFailed ? "failed" : "delivered", pushFailed ? "Push delivery failure simulation active." : smsFailed ? "SMS delivery failure simulation active." : "Delivered after authority, preference, and privacy checks.")
        };
        if (pushFailed)
        {
            events.Add(new(DateTimeOffset.UtcNow.ToString("O"), thread.FallbackChannel, smsFailed ? "escalated" : "fallback", smsFailed ? "Fallback SMS failed; in-app escalation retained." : "Fallback channel selected from recipient preference policy."));
        }

        var updated = thread with
        {
            Status = status,
            ValidationFindings = thread.ValidationFindings.Select(finding => finding.Code == "disclosure-audit" ? finding with { Resolved = true } : finding).ToArray(),
            DeliveryEvents = [.. events, .. thread.DeliveryEvents],
            DisclosureAudit = [disclosure, .. thread.DisclosureAudit],
            Messages = thread.Messages.Select((message, messageIndex) => messageIndex == 0 && message.Draft ? message with { Draft = false } : message).ToArray()
        };
        seed.SecureThreads[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-secure-send-{seed.AuditEvents.Count + 1}", thread.TenantId, request.PersonaId, "send-secure-message", "secure-communication-thread", thread.Id, "Notifications authority", status == "escalated" ? "queued" : "allowed", DateTimeOffset.UtcNow.ToString("O"), $"{thread.PreferredChannel} delivery {status}; disclosure audit {disclosure.Id} retained."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/partner-requests/{id}/accept", (string id, PartnerRequestActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.PartnerRequests.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The partner request was not found.", false));
        var partnerRequest = seed.PartnerRequests[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("partner.manage")) return Results.Json(new ApiError("permission-denied", "partner.manage is required for partner request actions.", true), statusCode: StatusCodes.Status403Forbidden);
        var status = request.PartnerApiUnavailable ? "retry-queued" : "accepted";
        var updated = partnerRequest with
        {
            Status = status,
            IntegrationState = request.PartnerApiUnavailable ? "retry-queued" : "sent",
            ValidationFindings = partnerRequest.ValidationFindings.Select(finding => finding.Code is "scope" or "credential" ? finding with { Resolved = true } : finding).ToArray(),
            StatusHistory = [new(DateTimeOffset.UtcNow.ToString("O"), request.PersonaId, "accept-partner-request", request.PartnerApiUnavailable ? "Partner API unavailable; request moved to retry queue." : "Partner accepted scoped transaction assignment."), .. partnerRequest.StatusHistory]
        };
        seed.PartnerRequests[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-partner-accept-{seed.AuditEvents.Count + 1}", partnerRequest.TenantId, request.PersonaId, "accept-partner-request", "partner-service-request", partnerRequest.Id, "Partner request authority", status == "retry-queued" ? "queued" : "allowed", DateTimeOffset.UtcNow.ToString("O"), updated.StatusHistory[0].Note));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/partner-requests/{id}/clarify", (string id, PartnerRequestActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.PartnerRequests.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The partner request was not found.", false));
        var partnerRequest = seed.PartnerRequests[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("partner.manage")) return Results.Json(new ApiError("permission-denied", "partner.manage is required for partner request actions.", true), statusCode: StatusCodes.Status403Forbidden);
        var updated = partnerRequest with
        {
            Status = "clarification-requested",
            IntegrationState = partnerRequest.IntegrationState == "failed" ? "manual-portal" : partnerRequest.IntegrationState,
            ValidationFindings = partnerRequest.ValidationFindings.Select(finding => finding.Code == "clarification" ? finding with { Resolved = false } : finding).ToArray(),
            StatusHistory = [new(DateTimeOffset.UtcNow.ToString("O"), request.PersonaId, "request-partner-clarification", "Clarification requested without expanding partner data scope."), .. partnerRequest.StatusHistory]
        };
        seed.PartnerRequests[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-partner-clarify-{seed.AuditEvents.Count + 1}", partnerRequest.TenantId, request.PersonaId, "request-partner-clarification", "partner-service-request", partnerRequest.Id, "Partner request authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), updated.StatusHistory[0].Note));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/partner-requests/{id}/reconcile", (string id, PartnerRequestActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.PartnerRequests.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The partner request was not found.", false));
        var partnerRequest = seed.PartnerRequests[index];
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("partner.manage")) return Results.Json(new ApiError("permission-denied", "partner.manage is required for partner request actions.", true), statusCode: StatusCodes.Status403Forbidden);
        var quantityOpen = partnerRequest.ValidationFindings.Any(x => x.Code == "quantity" && !x.Resolved);
        var updated = partnerRequest with
        {
            Status = quantityOpen ? "invoice-exception" : "reconciled",
            InvoiceState = quantityOpen ? "exception" : "matched",
            ValidationFindings = partnerRequest.ValidationFindings.Select(finding => finding.Code == "invoice" ? finding with { Resolved = true } : finding).ToArray(),
            StatusHistory = [new(DateTimeOffset.UtcNow.ToString("O"), request.PersonaId, "reconcile-partner-invoice", "Invoice reconciliation evaluated delivery quantity, SLA, and transaction scope."), .. partnerRequest.StatusHistory]
        };
        seed.PartnerRequests[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-partner-reconcile-{seed.AuditEvents.Count + 1}", partnerRequest.TenantId, request.PersonaId, "reconcile-partner-invoice", "partner-service-request", partnerRequest.Id, "Partner request authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), updated.StatusHistory[0].Note));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/family-portals/{id}/dependents/{participantId}/select", (string id, string participantId, FamilyPortalActionRequest request) =>
{
    lock (seedLock)
    {
        var index = seed.FamilyPortals.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The family portal was not found.", false));
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("family.access")) return Results.Json(new ApiError("permission-denied", "family.access is required for family portal actions.", true), statusCode: StatusCodes.Status403Forbidden);
        var portal = seed.FamilyPortals[index];
        if (!portal.Dependents.Any(x => x.ParticipantId == participantId)) return Results.NotFound(new ApiError("not-found", "The dependent is not authorized for this family user.", false));
        var updated = portal with { SelectedDependentId = participantId };
        seed.FamilyPortals[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-family-select-{seed.AuditEvents.Count + 1}", portal.TenantId, request.PersonaId, "select-family-dependent", "family-portal-dependent", participantId, "Family portal authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), "Dependent context switched and previous dependent data cleared from the response."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/family-portals/{id}/signatures/{signatureId}/sign", (string id, string signatureId, FamilyPortalActionRequest request) =>
{
    lock (seedLock)
    {
        var result = MutateFamilyPortal(seed, id, request, signatureId, "sign-family-form", (dependent, portal) =>
        {
            var active = dependent.AuthorityStatus == "active";
            return dependent with
            {
                SignatureQueue = dependent.SignatureQueue.Select(item =>
                {
                    if (item.Id != signatureId) return item;
                    var allowed = active && dependent.PermittedCategories.Contains(item.RequiredAuthority) && item.Version == "v2026.07";
                    return item with { Status = allowed ? "signed" : "blocked", AttestedAt = allowed ? DateTimeOffset.UtcNow.ToString("O") : item.AttestedAt };
                }).ToArray(),
                ApprovedUpdates =
                [
                    new($"family-update-signature-{portal.Id}-{signatureId}", active ? "Signed form sent for staff review" : "Signature authority review required", active ? "Family attestation captured; staff review keeps the approved clinical record unchanged until acceptance." : "The signer does not currently have enough authority for this dependent and form category.", active ? "Portal attestation workflow" : "Authority gate", DateTimeOffset.UtcNow.ToString("O"), [signatureId, dependent.ParticipantId]),
                    .. dependent.ApprovedUpdates
                ]
            };
        });
        return result;
    }
});
app.MapPost("/api/family-portals/{id}/feedback/{feedbackId}/submit", (string id, string feedbackId, FamilyPortalActionRequest request) =>
{
    lock (seedLock)
    {
        var result = MutateFamilyPortal(seed, id, request, feedbackId, "submit-family-feedback", (dependent, _) =>
            dependent with
            {
                FeedbackDrafts = dependent.FeedbackDrafts.Select(item =>
                    item.Id == feedbackId
                        ? item with
                        {
                            Status = item.Urgency is "urgent" or "critical" ? "escalated" : "submitted-review",
                            AttachmentState = request.Offline || request.StorageUnavailable ? "pending-upload" : item.AttachmentState == "none" ? "none" : "available",
                            TrackingId = item.TrackingId ?? $"FAM-{feedbackId.ToUpperInvariant()}",
                            SourceAttribution = $"{request.PersonaId} family portal submission for {dependent.ParticipantName}"
                        }
                        : item).ToArray()
            });
        return result;
    }
});
app.MapPost("/api/family-portals/{id}/sharing/{sharingId}/request", (string id, string sharingId, FamilyPortalActionRequest request) =>
{
    lock (seedLock)
    {
        var result = MutateFamilyPortal(seed, id, request, sharingId, "request-family-sharing", (dependent, _) =>
            dependent with
            {
                SharingRequests = dependent.SharingRequests.Select(item =>
                    item.Id == sharingId
                        ? item with
                        {
                            Status = dependent.AuthorityStatus == "active" ? "requested" : "blocked",
                            Reason = dependent.AuthorityStatus == "active" ? "Request routed to staff review; data sharing is not expanded until approved." : "Authority is limited or expired; staff review required before sharing changes."
                        }
                        : item).ToArray()
            });
        return result;
    }
});
app.MapPost("/api/admin/users/{id}/preview", (string id, AdminAccessActionRequest request) =>
{
    lock (seedLock)
    {
        return MutateAdminAccess(seed, id, request, "preview-admin-access", profile => profile with
        {
            RiskFindings = profile.RiskFindings.Select(finding => finding.Code == "effective-preview" ? finding with { Resolved = true } : finding).ToArray()
        }, "Effective access preview recalculated before any role change.");
    }
});
app.MapPost("/api/admin/users/{id}/sessions/{sessionId}/revoke", (string id, string sessionId, AdminAccessActionRequest request) =>
{
    lock (seedLock)
    {
        return MutateAdminAccess(seed, id, request, "revoke-admin-session", profile => profile with
        {
            Sessions = profile.Sessions.Select(session => session.Id == sessionId ? session with { Status = "revoked" } : session).ToArray()
        }, "Session revoked and permission cache invalidation queued.");
    }
});
app.MapPost("/api/admin/users/{id}/role-change", (string id, AdminRoleChangeRequest request) =>
{
    lock (seedLock)
    {
        return MutateAdminAccess(seed, id, new AdminAccessActionRequest(request.PersonaId), "request-admin-role-change", profile =>
        {
            var toxic = profile.RoleBundles.Contains("Billing Submitter") && request.RoleBundle == "Incident Closer";
            var selfElevation = profile.Id == request.PersonaId;
            return profile with
            {
                PendingRoleChange = toxic || selfElevation ? "blocked" : request.RoleBundle,
                RiskFindings = profile.RiskFindings.Select(finding => finding.Code switch
                {
                    "toxic-combination" => finding with { Resolved = !toxic },
                    "self-elevation" => finding with { Resolved = !selfElevation },
                    _ => finding
                }).ToArray()
            };
        }, "Role bundle change evaluated for self-elevation, toxic combinations, and last-admin protections.");
    }
});
app.MapPost("/api/participant-management/{id}/participants/{participantId}/select", (string id, string participantId, ParticipantManagementActionRequest request) =>
{
    lock (seedLock)
    {
        var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
        if (!permissions.Contains("people.view")) return Results.Json(new ApiError("permission-denied", "people.view is required for participant workspace access.", true), statusCode: StatusCodes.Status403Forbidden);
        var index = seed.ParticipantManagement.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound(new ApiError("not-found", "The participant workspace was not found.", false));
        var state = seed.ParticipantManagement[index];
        if (!state.Participants.Any(x => x.ParticipantId == participantId)) return Results.NotFound(new ApiError("not-found", "The participant is not in the selected workspace.", false));
        var updated = state with { SelectedParticipantId = participantId };
        seed.ParticipantManagement[index] = updated;
        seed.AuditEvents.Insert(0, new AuditEvent($"audit-participant-select-{seed.AuditEvents.Count + 1}", state.TenantId, request.PersonaId, "select-participant-workspace", "participant-workspace", participantId, "People view authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), "Participant workspace context switched with relationship and timeline scope refreshed."));
        return Results.Ok(updated);
    }
});
app.MapPost("/api/participant-management/{id}/merge-candidates/{candidateId}/queue", (string id, string candidateId, ParticipantManagementActionRequest request) =>
{
    lock (seedLock)
    {
        return MutateParticipantManagement(seed, id, request, candidateId, "queue-participant-merge", participant =>
            participant with
            {
                MergeCandidates = participant.MergeCandidates.Select(candidate => candidate.Id == candidateId ? candidate with { Status = "queued-review" } : candidate).ToArray()
            }, "Duplicate merge candidate queued for independent review.");
    }
});
app.MapPost("/api/participant-management/{id}/relationship-authorities/{authorityId}/refresh", (string id, string authorityId, ParticipantManagementActionRequest request) =>
{
    lock (seedLock)
    {
        return MutateParticipantManagement(seed, id, request, authorityId, "refresh-relationship-authority", participant =>
            participant with
            {
                RelationshipAuthorities = participant.RelationshipAuthorities.Select(authority => authority.Id == authorityId ? authority with { Status = "active", Expires = "2027-07-31" } : authority).ToArray()
            }, "Relationship authority refreshed after validation of identity and scope.");
    }
});
app.MapGet("/api/audit", (string? tenantId) =>
{
    lock (seedLock) return seed.AuditEvents.Where(x => tenantId is null || x.TenantId == tenantId).ToArray();
});
app.MapPost("/api/access/evaluate", (AccessRequest request) =>
{
    var personaPermissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
    var hasPermission = personaPermissions.Contains(request.PermissionCode);
    var separationBlocked = (request.PermissionCode is "incident.close" or "billing.submit") && request.RecordOwnerUserId == request.PersonaId;
    return new AccessDecision(
        hasPermission && !separationBlocked,
        request.PermissionCode,
        hasPermission ? ["Seeded role bundle"] : [],
        request.TenantId,
        ["Tenant membership active", "Facility/program scope required", "Minimum necessary fields"],
        separationBlocked ? "Separation of duties requires an independent approver." : hasPermission ? null : $"Missing permission {request.PermissionCode}.",
        request.PermissionCode is "configuration.publish" or "incident.close" or "billing.submit",
        separationBlocked);
});
app.MapGet("/api/operations/{category}", (string category, string? tenantId) =>
{
    var rows = seed.Operations.Where(x => x.Category.Equals(category, StringComparison.OrdinalIgnoreCase));
    return rows.Where(x => tenantId is null || x.TenantId == tenantId).Take(300);
});
app.MapPost("/api/work-items/{id}/resolve", (string id) =>
{
    var item = seed.WorkItems.FirstOrDefault(x => x.Id == id);
    if (item is null)
    {
        return Results.NotFound(new ApiError("not-found", "The work item was not found or is outside the current tenant scope.", false));
    }

    item.Status = "resolved";
    return Results.Ok(item);
});
app.MapGet("/api/summary", (string? tenantId) =>
{
    var people = seed.Participants.Where(x => tenantId is null || x.TenantId == tenantId).ToArray();
    var work = seed.WorkItems.Where(x => tenantId is null || x.TenantId == tenantId).ToArray();
    return new
    {
        activePeople = people.Count(x => x.Status == "active"),
        urgentWork = work.Count(x => x.Severity is "urgent" or "critical" && x.Status != "resolved"),
        facilities = seed.Facilities.Count(x => tenantId is null || x.TenantId == tenantId),
        openClaims = seed.Operations.Count(x => x.Category == "billing" && (tenantId is null || x.TenantId == tenantId)),
        lookupModel = "LookType + LookupValue"
    };
});
app.MapGet("/api/seed/validate", () =>
{
    var errors = new List<string>();
    var tenantIds = seed.Tenants.Select(x => x.Id).ToHashSet();
    var facilityIds = seed.Facilities.Select(x => x.Id).ToHashSet();
    foreach (var facility in seed.Facilities)
    {
        if (!tenantIds.Contains(facility.TenantId)) errors.Add($"Facility {facility.Id} has invalid tenant {facility.TenantId}.");
    }
    foreach (var participant in seed.Participants)
    {
        if (!tenantIds.Contains(participant.TenantId)) errors.Add($"Participant {participant.Id} has invalid tenant {participant.TenantId}.");
        if (!facilityIds.Contains(participant.FacilityId)) errors.Add($"Participant {participant.Id} has invalid facility {participant.FacilityId}.");
    }
    foreach (var operation in seed.Operations)
    {
        if (!tenantIds.Contains(operation.TenantId)) errors.Add($"Operation {operation.Id} has invalid tenant {operation.TenantId}.");
        if (!facilityIds.Contains(operation.FacilityId)) errors.Add($"Operation {operation.Id} has invalid facility {operation.FacilityId}.");
    }
    if (seed.Participants.Count < 400) errors.Add("Expected at least 400 participants.");
    if (seed.Operations.Count < 700) errors.Add("Expected at least 700 operational rows.");
    if (seed.Facilities.Count != 14) errors.Add("Expected exactly 14 seeded facilities.");

    return new
    {
        valid = errors.Count == 0,
        errors,
        counts = new
        {
            tenants = seed.Tenants.Count,
            facilities = seed.Facilities.Count,
            participants = seed.Participants.Count,
            workItems = seed.WorkItems.Count,
            operations = seed.Operations.Count,
            drafts = seed.Drafts.Count,
            scenarios = seed.Scenarios.Count,
            auditEvents = seed.AuditEvents.Count
        }
    };
});

IResult MutateFamilyPortal(DemoSeed state, string id, FamilyPortalActionRequest request, string recordId, string action, Func<FamilyDependentAccess, FamilyPortalState, FamilyDependentAccess> update)
{
    var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
    if (!permissions.Contains("family.access")) return Results.Json(new ApiError("permission-denied", "family.access is required for family portal actions.", true), statusCode: StatusCodes.Status403Forbidden);
    var index = state.FamilyPortals.FindIndex(x => x.Id == id);
    if (index < 0) return Results.NotFound(new ApiError("not-found", "The family portal was not found.", false));
    var portal = state.FamilyPortals[index];
    var dependent = portal.Dependents.FirstOrDefault(x => x.ParticipantId == portal.SelectedDependentId);
    if (dependent is null) return Results.BadRequest(new ApiError("dependent-required", "A valid dependent context is required before family portal actions.", false));

    var updatedDependent = update(dependent, portal);
    var updatedPortal = portal with { Dependents = portal.Dependents.Select(item => item.ParticipantId == dependent.ParticipantId ? updatedDependent : item).ToArray() };
    state.FamilyPortals[index] = updatedPortal;
    state.AuditEvents.Insert(0, new AuditEvent($"audit-family-{action}-{state.AuditEvents.Count + 1}", portal.TenantId, request.PersonaId, action, "family-portal", recordId, "Family portal authority", request.Offline || request.StorageUnavailable ? "queued" : "allowed", DateTimeOffset.UtcNow.ToString("O"), $"{dependent.ParticipantName} family portal action entered review with authority and minimum necessary checks."));
    return Results.Ok(updatedPortal);
}

IResult MutateAdminAccess(DemoSeed state, string id, AdminAccessActionRequest request, string action, Func<AdminAccessProfile, AdminAccessProfile> update, string reason)
{
    var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
    if (!permissions.Contains("users.manage")) return Results.Json(new ApiError("permission-denied", "users.manage is required for admin access actions.", true), statusCode: StatusCodes.Status403Forbidden);
    var index = state.AdminAccessProfiles.FindIndex(x => x.Id == id);
    if (index < 0) return Results.NotFound(new ApiError("not-found", "The admin access profile was not found.", false));
    var profile = state.AdminAccessProfiles[index];
    var updated = update(profile);
    state.AdminAccessProfiles[index] = updated;
    state.AuditEvents.Insert(0, new AuditEvent($"audit-admin-{action}-{state.AuditEvents.Count + 1}", profile.TenantId, request.PersonaId, action, "admin-access-profile", profile.Id, "Users manage authority", updated.PendingRoleChange == "blocked" ? "denied" : "allowed", DateTimeOffset.UtcNow.ToString("O"), reason));
    return Results.Ok(updated);
}

IResult MutateParticipantManagement(DemoSeed state, string id, ParticipantManagementActionRequest request, string recordId, string action, Func<ParticipantWorkspace, ParticipantWorkspace> update, string reason)
{
    var permissions = DemoSeed.Permissions.GetValueOrDefault(request.PersonaId, []);
    if (!permissions.Contains("people.view")) return Results.Json(new ApiError("permission-denied", "people.view is required for participant workspace actions.", true), statusCode: StatusCodes.Status403Forbidden);
    var index = state.ParticipantManagement.FindIndex(x => x.Id == id);
    if (index < 0) return Results.NotFound(new ApiError("not-found", "The participant workspace was not found.", false));
    var workspace = state.ParticipantManagement[index];
    var participant = workspace.Participants.FirstOrDefault(x => x.ParticipantId == workspace.SelectedParticipantId);
    if (participant is null) return Results.BadRequest(new ApiError("participant-required", "A valid participant must be selected before participant workspace actions.", false));

    var updatedParticipant = update(participant);
    var updatedWorkspace = workspace with
    {
        Participants = workspace.Participants.Select(item => item.ParticipantId == participant.ParticipantId ? updatedParticipant : item).ToArray()
    };
    state.ParticipantManagement[index] = updatedWorkspace;
    state.AuditEvents.Insert(0, new AuditEvent($"audit-participant-{action}-{state.AuditEvents.Count + 1}", workspace.TenantId, request.PersonaId, action, "participant-workspace", recordId, "People view authority", "allowed", DateTimeOffset.UtcNow.ToString("O"), reason));
    return Results.Ok(updatedWorkspace);
}

app.Run();

static string Slug(string value) => string.Join("-", value.Split([' ', '/', '&'], StringSplitOptions.RemoveEmptyEntries)).ToLowerInvariant();
static string ToTitle(string value) => string.Join(" ", value.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(word => word.Length == 0 ? word : char.ToUpperInvariant(word[0]) + word[1..]));
static AuthSessionDto BuildAuthSession(AuthUser authUser, DemoSeed seed)
{
    var tenant = seed.Tenants.First(tenant => tenant.Id == authUser.TenantId);
    return new AuthSessionDto(
        authUser.UserId,
        authUser.PersonaId,
        authUser.TenantId,
        tenant.Code,
        tenant.Name,
        authUser.DisplayName,
        authUser.Email,
        authUser.RoleSummary,
        authUser.DemoOnly,
        authUser.Permissions);
}

record ApiError(string Code, string Message, bool Retryable);
record LookType(string Id, string Code, string Name);
record LookupValue(string Id, string LookTypeId, string Code, string Label);
record LookupPacket(IReadOnlyList<LookType> LookTypes, IReadOnlyList<LookupValue> LookupValues);
record Tenant(string Id, string Code, string Name, string SubscriptionTier);
record Facility(string Id, string TenantId, string OrganizationId, string Code, string Name, string FacilityType, int Capacity, string[] EnabledProgramIds);
record Participant(string Id, string TenantId, string FacilityId, string FacilityProgramId, string Identifier, string LegalName, int Age, string PrimaryPayer, string Status, string AuthRisk, string[] Alerts, string FamilyContact);
record WorkItem(string Id, string TenantId, string? FacilityId, string Title, string Type, string Severity, string Due, string Owner, string Context, string WhyItMatters, string Action, string[] RoutingReasons)
{
    public string Status { get; set; } = "open";
}
record Operation(string Id, string TenantId, string FacilityId, string Category, string Label, string Owner, string Status, string Severity, string DueOrTime, decimal Value, string[] Blockers);
record DraftEnvelope(string Id, string TenantId, string EntityType, string? EntityId, string OwnerUserId, string SourceType, string Title, string SaveState, string[] MissingItems, string SyncStatus, string UpdatedAt, string[] Provenance);
record DocumentStorageItem(string Id, string TenantId, string OwnerType, string OwnerLabel, string Category, string Filename, string Sensitivity, string StorageState, int Version, string ObjectKey, string Retention, string? Blocker);
record AiVoiceJob(string Id, string TenantId, string TaskType, string SourceRecord, string Status, int RiskLevel, string OutputTitle, string[] Provenance, string RequiredReview, bool ExternalProcessing);
record WorkflowScenario(string Id, string TenantId, string Name, string Workspace, int CurrentStep, string[] Steps, string[] ValidationFindings, string[] SecurityFindings, string MobileMode);
record WorkflowRun(string Id, string TenantId, string FacilityId, string ScenarioId, string Name, string ParticipantName, string PrimaryActor, string Workspace, string Status, int CurrentStep, WorkflowRunStep[] Steps, WorkflowArtifact[] Artifacts, string[] ValidationGates, string[] SecurityGates, string OfflineBehavior, string AiVoiceBehavior)
{
    public string Status { get; set; } = Status;
    public int CurrentStep { get; set; } = CurrentStep;
}
record WorkflowRunStep(string Label, string Owner, string State, string Action)
{
    public string State { get; set; } = State;
}
record WorkflowArtifact(string Label, string Kind, string State);
record WorkflowFieldEdit(string Id, string TenantId, string RunId, string FieldLabel, string PreviousValue, string NewValue, string ActorUserId, string Action, string At);
record AuditEvent(string Id, string TenantId, string ActorUserId, string Action, string RecordType, string RecordId, string Authority, string Result, string At, string Reason);
record AccessRequest(string PersonaId, string TenantId, string PermissionCode, string? RecordOwnerUserId);
record AccessDecision(bool Allowed, string PermissionCode, string[] AuthoritySources, string Scope, string[] Restrictions, string? DenialReason, bool RequiresReauthentication, bool RequiresIndependentApprover);
record AuthUser(string UserId, string PersonaId, string TenantId, string DisplayName, string Email, string Password, string RoleSummary, bool DemoOnly, string[] Permissions)
{
    public string Password { get; set; } = Password;
}
record AuthSessionDto(string UserId, string PersonaId, string TenantId, string TenantCode, string TenantName, string DisplayName, string Email, string RoleSummary, bool DemoOnly, string[] Permissions);
record DevAuthUserDto(string DisplayName, string Email, string Password, string TenantCode, string TenantName, string RoleSummary, bool DemoOnly);
record LoginRequest(string Email, string Password);
record ForgotPasswordRequest(string Email);
record RegisterCompanyRequest(string CompanyLegalName, string? CompanyDbaName, string TenantCode, string CompanyPhone, string OwnerFirstName, string OwnerLastName, string OwnerEmail, string Password);
record WorkflowFieldValue(string Label, string Value, bool Required);
record WorkflowActionRequest(string OutcomeCode, string Note, bool Submit, WorkflowFieldValue[] Fields);
record ScreenOperationalSpec(string ScreenId, string DocumentRef, string RouteFamily, string PrimaryPermission, string MobileMode, string[] PageFamilies, string[] ComponentFamilies, string UiPass, string UxPass, string EasePass, string ValidationPass, string SecurityPass, string RecoveryPass, string VolumeTarget);
record ScreenPageFamily(string Id, string ScreenId, string Label, string RouteFamily, string Permission, string MobileMode, string Status, string Validation, string Security, string Action);
record TemplateSetupAnswer(string Code, string Question, string Answer, bool Required);
record TemplateRolePreview(string Role, int PermissionCount, string[] VisibleWorkspaces, string[] RestrictedFields);
record TemplateDevicePreview(string Device, string Mode, string[] EnabledActions);
record TemplateValidationFinding(string Code, string Label, string Severity, bool Resolved);
record TemplateSetupState(string Id, string TenantId, string FacilityId, string ProgramId, string SelectedTemplateId, TemplateSetupAnswer[] Answers, string[] AvailablePacks, string[] SelectedPacks, TemplateRolePreview[] RolePreview, TemplateDevicePreview[] DevicePreview, TemplateValidationFinding[] ValidationFindings, string? AttestedBy, string? PublishedAt, string Status, string[] EffectiveSummary);
record IntakeRequiredSection(string Id, string Label, bool Required, string Applicability);
record IntakeReferralChannel(string Id, string Name, bool Enabled, string IntakeOwnerRole, int SlaHours);
record IntakeRequiredDocument(string Id, string Name, string Stage, bool Required, string Source);
record IntakeDuplicateRule(string Id, string Label, string Threshold, bool Enabled);
record IntakeStagePolicy(string Id, string Stage, string OwnerRole, int MaxAgeHours, bool AutoAdvance);
record IntakeRoutingBundle(string Id, string Trigger, string[] Roles, int EscalationHours);
record IntakeWaitlistPolicy(string PrioritizationModel, int HoldDays, int OverbookPercentage);
record IntakeEnrollmentPolicy(bool RevalidateBeforeEnrollment, bool RequireClinicalApproval, bool RequireFinancialClassReview);
record IntakeDecisionAuthority(string Id, string Decision, string Role, bool IndependentReview);
record IntakeSimulationCheck(string Id, string Name, string Status, string Detail);
record IntakeConfigurationFinding(string Code, string Label, string Severity, bool Resolved);
record IntakeConfigurationState(string Id, string TenantId, string FacilityId, string FacilityTypeLabel, string IntakeTemplate, string ModuleStatus, IntakeRequiredSection[] RequiredSections, IntakeReferralChannel[] ReferralChannels, IntakeRequiredDocument[] RequiredDocuments, IntakeDuplicateRule[] DuplicateRules, IntakeStagePolicy[] StagePolicies, IntakeRoutingBundle[] RoutingBundles, IntakeWaitlistPolicy WaitlistPolicy, IntakeEnrollmentPolicy EnrollmentPolicy, IntakeDecisionAuthority[] DecisionAuthorities, IntakeSimulationCheck[] SimulationChecks, IntakeConfigurationFinding[] ValidationFindings, string[] EffectiveSummary);
record TemplatePublishRequest(string PersonaId);
record FailureSimulationOption(string Code, string Label, string Effect, bool DemoAdminOnly);
record MorningBriefFact(string Label, string Value, string Source);
record MorningBriefSignal(string Label, string Value, string Direction, string Evidence);
record MorningBriefRecommendation(string Id, string Title, string Rationale, string RiskLevel, string Status, string? DraftWorkItemId);
record MorningBrief(string Id, string TenantId, string? GeneratedAt, string Status, MorningBriefFact[] Facts, MorningBriefSignal[] Signals, MorningBriefRecommendation[] Recommendations);
record SecureCommunicationFinding(string Code, string Label, string Severity, bool Resolved);
record SecureCommunicationDeliveryEvent(string At, string Channel, string Status, string Reason);
record SecureCommunicationMessage(string Sender, string Body, string At, bool Draft);
record SecureCommunicationDisclosure(string Id, string At, string ActorUserId, string Channel, bool MinimumNecessary, string RecipientAuthority, string ContentHash);
record SecureCommunicationThread(string Id, string TenantId, string FacilityId, string ParticipantId, string Subject, string Audience, string RecipientName, string RecipientAuthority, string PreferredChannel, string FallbackChannel, string Status, string PrivacyPreview, string InternalContext, SecureCommunicationFinding[] ValidationFindings, SecureCommunicationDeliveryEvent[] DeliveryEvents, SecureCommunicationMessage[] Messages, SecureCommunicationDisclosure[] DisclosureAudit);
record SecureThreadActionRequest(string PersonaId, bool PushDeliveryFailure, bool SmsDeliveryFailure);
record PartnerRequestFinding(string Code, string Label, string Severity, bool Resolved);
record PartnerRequestHistory(string At, string Actor, string Action, string Note);
record PartnerServiceRequest(string Id, string TenantId, string FacilityId, string PartnerName, string PartnerType, string AssignedPartnerUserId, string ParticipantName, string RequestType, string Status, string SlaDue, string ScopeSummary, string IntegrationState, string InvoiceState, PartnerRequestFinding[] ValidationFindings, PartnerRequestHistory[] StatusHistory);
record PartnerRequestActionRequest(string PersonaId, bool PartnerApiUnavailable);
record FamilyPortalState(string Id, string TenantId, string FamilyUserId, string SelectedDependentId, FamilyDependentAccess[] Dependents);
record FamilyDependentAccess(string ParticipantId, string ParticipantName, string Relationship, string AuthorityStatus, string AuthorityExpires, string[] PermittedCategories, string[] RestrictedCategories, string ScheduleStatus, string TransportStatus, string PickupAuthority, FamilySignatureItem[] SignatureQueue, FamilyCareUpdate[] ApprovedUpdates, string BillingSummary, int MessagesDue, FamilyFeedbackItem[] FeedbackDrafts, FamilySharingRequest[] SharingRequests);
record FamilySignatureItem(string Id, string Title, string Version, string Due, string RequiredAuthority, string Status, string? AttestedAt);
record FamilyCareUpdate(string Id, string Title, string Summary, string ApprovedBy, string ApprovedAt, string[] SourceRecords);
record FamilyFeedbackItem(string Id, string Category, string Urgency, string Details, string Status, string SourceAttribution, string AttachmentState, string? TrackingId);
record FamilySharingRequest(string Id, string Label, string Status, string Reason);
record FamilyPortalActionRequest(string PersonaId, bool Offline, bool StorageUnavailable);
record AdminAccessProfile(string Id, string TenantId, string DisplayName, string Email, string Status, string[] RoleBundles, string[] Facilities, int PermissionCount, string MfaStatus, string LastLogin, AdminRiskFinding[] RiskFindings, AdminSession[] Sessions, string? PendingRoleChange);
record AdminRiskFinding(string Code, string Label, string Severity, bool Resolved);
record AdminSession(string Id, string Device, string Location, string LastSeen, string Status);
record AdminAccessActionRequest(string PersonaId);
record AdminRoleChangeRequest(string PersonaId, string RoleBundle);
record ParticipantManagementState(string Id, string TenantId, string SelectedParticipantId, ParticipantWorkspace[] Participants);
record ParticipantWorkspace(string ParticipantId, string LegalName, string Identifier, string Payer, string Status, string DuplicateRisk, ParticipantRelationshipAuthority[] RelationshipAuthorities, ParticipantTimelineEvent[] Timeline, ParticipantMergeCandidate[] MergeCandidates);
record ParticipantRelationshipAuthority(string Id, string PersonName, string Relationship, string[] Authority, string Expires, string Status);
record ParticipantTimelineEvent(string Id, string At, string Label, string Detail, string Visibility);
record ParticipantMergeCandidate(string Id, string Label, string[] MatchReasons, string Status);
record ParticipantManagementActionRequest(string PersonaId);

sealed class DemoSeed
{
    public required LookupPacket Lookups { get; init; }
    public required List<Tenant> Tenants { get; init; }
    public required List<Facility> Facilities { get; init; }
    public required List<Participant> Participants { get; init; }
    public required List<WorkItem> WorkItems { get; init; }
    public required List<Operation> Operations { get; init; }
    public required List<DraftEnvelope> Drafts { get; init; }
    public required List<DocumentStorageItem> StorageItems { get; init; }
    public required List<AiVoiceJob> AiVoiceJobs { get; init; }
    public required List<WorkflowScenario> Scenarios { get; init; }
    public required List<WorkflowRun> WorkflowRuns { get; init; }
    public required List<WorkflowFieldEdit> WorkflowFieldEdits { get; init; }
    public required List<AuditEvent> AuditEvents { get; init; }
    public required List<ScreenOperationalSpec> ScreenSpecs { get; init; }
    public required List<TemplateSetupState> TemplateSetups { get; init; }
    public required List<FailureSimulationOption> FailureSimulations { get; init; }
    public required List<MorningBrief> MorningBriefs { get; init; }
    public required List<SecureCommunicationThread> SecureThreads { get; init; }
    public required List<PartnerServiceRequest> PartnerRequests { get; init; }
    public required List<FamilyPortalState> FamilyPortals { get; init; }
    public required List<AdminAccessProfile> AdminAccessProfiles { get; init; }
    public required List<ParticipantManagementState> ParticipantManagement { get; init; }
    public required List<IntakeConfigurationState> IntakeConfigurations { get; init; }
    public required List<AuthUser> AuthUsers { get; init; }

    public static readonly Dictionary<string, string[]> Permissions = new()
    {
        ["user-raj-mehta"] = ["work.view", "company.view", "company.manage", "people.view", "intake.view", "scheduling.view", "transport.dispatch", "medication.review", "incident.triage", "capa.manage", "billing.view", "documents.view", "partner.manage", "family.access", "reports.view", "plans.view", "services.manage", "workforce.view", "notifications.manage", "compliance.view", "configuration.publish", "users.manage", "ai.use"],
        ["user-maria-lopez"] = ["work.view", "company.view", "people.view", "intake.view", "intake.edit", "scheduling.view", "transport.dispatch", "incident.triage", "capa.manage", "billing.view", "documents.view", "reports.view", "plans.view", "workforce.view", "notifications.manage", "compliance.view"],
        ["user-maya-patel"] = ["work.view", "people.view", "people.edit", "intake.view", "scheduling.view", "service.submit", "incident.report", "documents.view", "reports.view", "plans.view", "services.manage", "ai.use"],
        ["user-sarah-nguyen"] = ["work.view", "people.view", "service.submit", "incident.report", "documents.upload", "ai.use"],
        ["user-james-carter"] = ["work.view", "company.view", "people.view", "scheduling.view", "medication.review", "incident.triage", "capa.manage", "documents.view", "reports.view", "plans.view", "workforce.view", "compliance.view"],
        ["user-luis-ramirez"] = ["work.view", "transport.drive", "incident.report"],
        ["user-david-chen"] = ["work.view", "partner.manage", "documents.view"],
        ["user-elaine-carter"] = ["work.view", "family.access", "documents.upload"]
    };

    public static DemoSeed Build()
    {
        var tenants = new List<Tenant>
        {
            new("tenant-brightpath", "BPBHG", "BrightPath Behavioral Health Group", "enterprise"),
            new("tenant-sunrise", "SCCN", "Sunrise Community Care Network", "enterprise"),
            new("tenant-horizon", "HALS", "Horizon Ability & Living Services", "enterprise")
        };

        var facilities = new List<Facility>
        {
            NewFacility("facility-bp-north", "tenant-brightpath", "org-brightpath", "BP-01", "BrightPath North Brunswick Clinic", "aba-clinic", 52),
            NewFacility("facility-bp-princeton", "tenant-brightpath", "org-brightpath", "BP-02", "BrightPath Princeton Clinic", "aba-clinic", 38),
            NewFacility("facility-bp-newark", "tenant-brightpath", "org-brightpath", "BP-03", "BrightPath Newark Clinic", "aba-clinic", 46),
            NewFacility("facility-bp-home", "tenant-brightpath", "org-brightpath", "BP-04", "BrightPath Central Home & Community Services", "home-community-service-area", 70),
            NewFacility("facility-sun-trenton", "tenant-sunrise", "org-sunrise", "SUN-01", "Sunrise Trenton Adult Day Center", "adult-day-center", 92),
            NewFacility("facility-sun-hamilton", "tenant-sunrise", "org-sunrise", "SUN-02", "Sunrise Hamilton Day & Memory Center", "adult-day-center", 68),
            NewFacility("facility-sun-princeton", "tenant-sunrise", "org-sunrise", "SUN-03", "Sunrise Princeton Community Day Program", "adult-day-center", 44),
            NewFacility("facility-sun-home", "tenant-sunrise", "org-sunrise", "SUN-04", "Sunrise Home & Personal Care Services", "home-community-service-area", 120),
            NewFacility("facility-sun-depot", "tenant-sunrise", "org-sunrise", "SUN-05", "Sunrise Transportation and Fleet Depot", "transportation-depot", 18),
            NewFacility("facility-hor-edison", "tenant-horizon", "org-horizon", "HOR-01", "Horizon Edison Day Habilitation Center", "multi-service-care-center", 86),
            NewFacility("facility-hor-employment", "tenant-horizon", "org-horizon", "HOR-02", "Horizon Employment & Community Hub", "employment-community-hub", 50),
            NewFacility("facility-hor-maple", "tenant-horizon", "org-horizon", "HOR-03", "Maple Grove Residence", "group-home", 6),
            NewFacility("facility-hor-riverbend", "tenant-horizon", "org-horizon", "HOR-04", "Riverbend Residence", "group-home", 8),
            NewFacility("facility-hor-oakview", "tenant-horizon", "org-horizon", "HOR-05", "Oakview Supported Living & Transport Hub", "transportation-depot", 42)
        };

        var participants = new List<Participant>
        {
            new("person-bp-client-0001", "tenant-brightpath", "facility-bp-north", "fp-facility-bp-north", "BP-0001", "Emily Carter", 8, "Garden State Family Health", "active", "urgent", ["Plan review due", "Protocol change pending"], "Elaine Carter"),
            new("person-bp-client-0002", "tenant-brightpath", "facility-bp-newark", "fp-facility-bp-newark", "BP-0002", "Jason Morris", 11, "NJ Community Medicaid Demo Plan", "active", "critical", ["Session uncovered", "Authorization low"], "Danielle Morris"),
            new("person-sun-0001", "tenant-sunrise", "facility-sun-trenton", "fp-facility-sun-trenton", "SUN-0001", "John Smith", 79, "SeniorCare Day Services Contract", "active", "urgent", ["Medication refusal draft", "Fall risk"], "Priya Smith"),
            new("person-hor-0001", "tenant-horizon", "facility-hor-edison", "fp-facility-hor-edison", "HOR-0001", "Daniel Foster", 27, "Community Living Waiver Demo", "active", "important", ["Seizure precautions", "Handoff pending"], "Michael Foster")
        };
        participants.AddRange(GenerateParticipants(facilities, 420));

        var work = new List<WorkItem>
        {
            new("work-sun-route-driver", "tenant-sunrise", "facility-sun-depot", "Route B has no driver", "exception", "urgent", "08:15", "Maria Lopez", "Sunrise transportation dispatch", "Service interruption and family ETA risk", "Assign replacement", ["Transportation Dispatcher", "Facility Administrator", "On-Call Manager"]),
            new("work-sun-med-refusal", "tenant-sunrise", "facility-sun-trenton", "John Smith medication refusal incident needs review", "approval", "urgent", "10:45", "Nurse Karen Douglas", "Sunrise Trenton Adult Day", "Medication and incident record cannot finalize", "Review incident draft", ["Center Administrator", "Medication Reviewer"]),
            new("work-bp-auth", "tenant-brightpath", "facility-bp-newark", "Jason Morris authorization expires with 7 future sessions affected", "exception", "urgent", "Jul 31", "Angela Reed", "BrightPath Newark ABA", "Scheduling may create nonbillable services", "Start renewal", ["Clinical Director", "Authorization Specialist", "Scheduler"]),
            new("work-hor-capa", "tenant-horizon", "facility-hor-riverbend", "CAPA effectiveness review due for shift handoff omissions", "approval", "urgent", "Today", "James Carter", "Riverbend Residence", "Repeat incidents may indicate ineffective correction", "Open CAPA", ["Compliance Action Owner", "IDD Director"])
        };

        var operations = GenerateOperations(facilities, participants, 760);
        var drafts = new List<DraftEnvelope>
        {
            new("draft-aba-emily-note", "tenant-brightpath", "service-note", "person-bp-client-0001", "user-sarah-nguyen", "ai-generated", "Emily Carter ABA session note", "Saved as draft", ["Guardian signature", "BCBA review"], "synced", "2026-07-23T10:42:00-04:00", ["Target data", "Voice dictation", "AI note draft"]),
            new("draft-sun-med-refusal", "tenant-sunrise", "incident", "person-sun-0001", "user-maria-lopez", "voice-command", "John Smith medication refusal incident", "Waiting to sync", ["Medical follow-up confirmation", "Family notification review"], "pending", "2026-07-23T10:08:00-04:00", ["Voice quick report", "Medication pass exception"]),
            new("draft-hor-community-note", "tenant-horizon", "service-note", "person-hor-0001", "user-james-carter", "manual", "Daniel Foster community activity note", "Conflict requires review", ["Conflict resolution"], "conflict", "2026-07-23T07:54:00-04:00", ["Offline DSP note", "Coordinator edit"])
        };
        var scenarios = new List<WorkflowScenario>
        {
            Scenario("scenario-aba-intake", "tenant-brightpath", "ABA intake to first session", "ABA Clinical", ["Referral duplicate check", "Assessment scheduled", "Treatment plan draft", "Authorization entered", "First session note AI review", "Claim readiness update"], ["Authorization units must cover scheduled service", "AI note remains draft until reviewed"], ["RBT cannot submit outside assigned clients", "Claim release requires signed note"], "M-Full"),
            Scenario("scenario-adult-day", "tenant-sunrise", "Adult day daily journey", "Daily Operations", ["Route boarded", "Participant checked in", "Medication refusal captured", "Meal/activity recorded", "Family update reviewed", "Pickup PIN verified"], ["Medication refusal requires incident follow-up", "Expired pickup authority blocks handoff"], ["Driver sees transport minimum necessary only", "Nurse review required before family update"], "M-Full"),
            Scenario("scenario-idd-shift", "tenant-horizon", "IDD residential shift", "Residential Operations", ["Handoff reviewed", "Goal progress offline", "Personal funds receipt drafted", "Sync conflict resolved", "Next staff acknowledgment"], ["Transaction creator cannot reconcile own purchase", "Offline sync rejects revoked role"], ["Restricted allegation content hidden without case grant"], "M-Full")
        };
        var auditEvents = new List<AuditEvent>
        {
            new("audit-001", "tenant-sunrise", "user-maria-lopez", "assign-driver", "route", "work-sun-route-driver", "Transportation Dispatcher", "allowed", "2026-07-23T08:12:00-04:00", "Route B missing driver"),
            new("audit-002", "tenant-horizon", "user-james-carter", "close-incident", "incident", "incident-0005", "Incident Triage", "denied", "2026-07-23T08:20:00-04:00", "Independent closer required"),
            new("audit-003", "tenant-brightpath", "user-sarah-nguyen", "create-ai-draft", "service-note", "draft-aba-emily-note", "RBT assigned client", "drafted", "2026-07-23T10:42:00-04:00", "Voice/AI created draft pending review")
        };
        var workflowRuns = new List<WorkflowRun>
        {
            Run("run-aba-session", "tenant-brightpath", "facility-bp-north", "scenario-aba-intake", "ABA intake to first billable session", "Emily Carter", "Sarah Nguyen / Dr. Maya Patel", "ABA Clinical", "ready-for-review"),
            Run("run-adult-day-journey", "tenant-sunrise", "facility-sun-trenton", "scenario-adult-day", "Adult day daily journey with medication exception", "John Smith", "Maria Lopez / Nurse Karen Douglas", "Daily Operations", "blocked"),
            Run("run-idd-shift", "tenant-horizon", "facility-hor-riverbend", "scenario-idd-shift", "IDD residential shift and personal funds", "Daniel Foster", "James Carter / Tanya Brooks", "Residential Operations", "blocked"),
            Run("run-transport-disruption", "tenant-sunrise", "facility-sun-depot", "scenario-transport", "Transportation disruption and family ETA", "Route B riders", "Maria Lopez / Luis Ramirez", "Transportation Dispatch", "in-progress"),
            Run("run-billing-denial", "tenant-brightpath", "facility-bp-newark", "scenario-billing", "Authorization and claim denial appeal", "Jason Morris", "Angela Reed", "Billing", "in-progress"),
            Run("run-family-partner", "tenant-sunrise", "facility-sun-trenton", "scenario-adult-day", "Family and pharmacy partner coordination", "John Smith", "Priya Smith / David Chen", "Family & Partner", "in-progress") with
            {
                Steps =
                [
                    new("Family message privacy preview", "Nurse Karen Douglas", "done", "Preview message"),
                    new("Pharmacy refill request drafted", "Medication Reviewer", "current", "Review refill"),
                    new("Partner delivery discrepancy logged", "David Chen", "pending", "Open discrepancy"),
                    new("Attachment scan verified", "Document service", "pending", "Verify attachment"),
                    new("Family/partner update sent", "Maria Lopez", "pending", "Send update")
                ],
                Artifacts =
                [
                    new("Secure family message", "message", "draft"),
                    new("Pharmacy request", "task", "available"),
                    new("Delivery discrepancy", "audit", "available")
                ],
                ValidationGates = ["Recipient authority required", "Attachment scan must be available"],
                SecurityGates = ["Partner sees assigned transaction only", "Family authority differs by dependent"]
            },
            Run("run-template-publish", "tenant-sunrise", "facility-sun-trenton", "scenario-template", "Template-first configuration publish", "Sunrise Trenton Adult Day Center", "Raj Mehta", "Configuration", "ready-for-review")
        };
        var templateSetups = new List<TemplateSetupState>
        {
            new(
                "setup-sun-adult-day",
                "tenant-sunrise",
                "facility-sun-trenton",
                "fp-facility-sun-trenton",
                "tpl-adult-day-trans-med",
                [
                    new("service-lines", "Which services should open on first publish?", "Adult day, memory support, transportation, medication pass, meals", true),
                    new("payer-model", "What billing model should be installed?", "Managed care authorization with private-pay fallback", true),
                    new("family-access", "How much family portal access is allowed?", "Schedule, transport ETA, forms, privacy-safe care updates", true),
                    new("attestation-owner", "Who attests to configuration accuracy?", "Raj Mehta", true)
                ],
                ["Memory Support", "Transportation", "Medication", "Meals", "Family Portal", "Partner Portal", "Home EVV", "Advanced Analytics"],
                ["Memory Support", "Transportation", "Medication", "Meals", "Family Portal"],
                [
                    new("Center Administrator", 31, ["Daily Operations", "Medication", "Incidents", "Family"], ["Full SSN", "Partner credentials"]),
                    new("Driver", 6, ["Driver Mobile", "Route Handoff"], ["Clinical notes", "Billing facts"]),
                    new("Family Contact", 8, ["Family Home", "Transport ETA", "Forms"], ["Restricted clinical narrative", "Other dependents"])
                ],
                [
                    new("Desktop", "D-Preferred setup and publish", ["Validate dependencies", "Preview roles", "Publish"]),
                    new("Tablet", "M-ViewApprove", ["Review packs", "Inspect effective values"]),
                    new("Phone", "M-Simplified", ["Approve attestation", "View warnings"])
                ],
                [
                    new("required-answers", "All guided questions answered", "normal", true),
                    new("pack-conflict", "Capability pack conflicts resolved", "important", true),
                    new("role-device-preview", "Role and device previews generated", "normal", true),
                    new("reauth", "Publish requires reauthentication and configuration.publish", "urgent", false)
                ],
                null,
                null,
                "validated",
                ["Draft inspector ready; publish will update facility/program workspace context."])
        };
        var storageItems = new List<DocumentStorageItem>
        {
            Storage("doc-emily-auth", "tenant-brightpath", "participant", "Emily Carter", "Authorization letter", "emily-auth-2026.pdf", "confidential", "available", 2, "Clinical billing references immutable version."),
            Storage("doc-sun-refusal-photo", "tenant-sunrise", "workflow", "John Smith medication refusal", "Incident evidence photo", "refusal-evidence.jpg", "restricted", "queued", 1, "Backblaze unavailable; metadata preserved."),
            Storage("doc-sun-malware-test", "tenant-sunrise", "facility", "Sunrise Trenton", "Uploaded form", "malware-test-file.pdf", "routine", "rejected", 1, "Rejected by malware simulation."),
            Storage("doc-hor-investigation", "tenant-horizon", "workflow", "Restricted allegation scenario", "Witness statement", "witness-statement.pdf", "restricted", "legal-hold", 3, "Legal hold prevents purge.")
        };
        var aiVoiceJobs = new List<AiVoiceJob>
        {
            Ai("ai-emily-note", "tenant-brightpath", "session-note", "Emily Carter session", "draft-ready", 3, "AI ABA session note draft", ["Target data", "Voice dictation"], "BCBA review required", true),
            Ai("ai-sun-incident", "tenant-sunrise", "incident-summary", "John Smith medication refusal", "draft-ready", 3, "Medication refusal incident summary", ["Voice transcript", "Medication pass exception"], "Nurse review required", false),
            Ai("voice-template-publish", "tenant-sunrise", "voice-command", "Template publish preview", "reviewed", 4, "Voice command confirmation", ["Transcript", "Interpreted intent"], "Reauthentication before publish", false),
            Ai("ai-hor-capa", "tenant-horizon", "capa-suggestion", "Residential handoff CAPA", "processing", 2, "CAPA action suggestions", ["Incident cluster", "Handoff audit"], "Compliance owner review required", false)
        };
        var failureSimulations = new List<FailureSimulationOption>
        {
            new("offline", "Offline", "Drafts save locally; final submit waits for sync.", true),
            new("slowNetwork", "Slow network", "Actions show pending/retry language.", true),
            new("saveFailure", "Save failure", "Draft remains recoverable with retry.", true),
            new("conflictOnNextSave", "Conflict on next save", "Merge review is required before sync.", true),
            new("backblazeUnavailable", "Backblaze unavailable", "Document upload metadata queues before binary transfer.", true),
            new("documentMalwareRejection", "Document malware rejection", "Malware test file is quarantined and rejected.", true),
            new("aiUnavailable", "AI unavailable", "Manual workflow remains available.", true),
            new("aiSlow", "AI slow", "AI jobs stay processing with human fallback.", true),
            new("pushDeliveryFailure", "Push delivery failure", "Notification falls back to SMS/in-app.", true),
            new("smsDeliveryFailure", "SMS delivery failure", "External reminder escalates in-app.", true),
            new("partnerApiUnavailable", "Partner API unavailable", "Partner transactions stay scoped and move to retry.", true),
            new("evvAggregatorRejection", "EVV aggregator rejection", "Claim readiness blocks service until EVV rejection is resolved.", true),
            new("overnightAnalyticsStale", "Overnight analytics stale", "Morning brief marks deterministic facts stale.", true)
        };
        var morningBriefs = new List<MorningBrief>
        {
            new(
                "brief-tenant-sunrise",
                "tenant-sunrise",
                null,
                "not-generated",
                [
                    new("Expected attendance", "86 participants", "Daily Operations schedule"),
                    new("Route exceptions", "Route B missing driver; Route D late", "Transportation dispatch"),
                    new("Medication exceptions", "3 review items", "Medication pass and incident drafts"),
                    new("Claim blockers", "17 services blocked", "Billing readiness queue")
                ],
                [
                    new("Late route trend", "+18% vs last 4 Mondays", "up", "12-week route punctuality sample"),
                    new("Medication refusal follow-up", "2 unresolved over threshold", "up", "Incident/medication join"),
                    new("Billing readiness", "7.4% improvement", "down", "Nightly claim prerequisite rollup")
                ],
                [
                    new("rec-route-b-staffing", "Open Route B staffing intervention", "Route B has repeated driver gaps and family ETA impact.", "urgent", "suggested", null),
                    new("rec-med-refusal-review", "Create medication refusal review huddle", "Two medication follow-ups are over threshold and linked to draft incidents.", "important", "suggested", null),
                    new("rec-claim-blockers", "Assign billing readiness cleanup block", "Blocked services cluster around note signature and EVV rejection.", "normal", "suggested", null)
                ])
        };
        var secureThreads = new List<SecureCommunicationThread>
        {
            new(
                "thread-sun-family-eta",
                "tenant-sunrise",
                "facility-sun-trenton",
                "person-sun-0001",
                "John Smith Route B ETA update",
                "family",
                "Priya Smith",
                "Guardian authorized for schedule, transport ETA, forms, and privacy-safe care updates.",
                "push",
                "sms",
                "draft",
                "John is safe at Sunrise. Route B is delayed; pickup ETA is 4:35 PM. Please use the app for details.",
                "Route B missing driver; medication refusal and fall-risk details remain internal until nurse-approved.",
                [
                    new("recipient-authority", "Recipient authority verified for transport ETA", "urgent", false),
                    new("privacy-preview", "Lock-screen preview removes diagnosis, medication, and incident details", "important", false),
                    new("preference-policy", "Push preferred with SMS fallback and in-app retention", "normal", false),
                    new("disclosure-audit", "Disclosure audit required at send", "important", false)
                ],
                [new("2026-07-23T07:42:00-04:00", "in-app", "queued", "Draft created from transportation disruption workflow.")],
                [new("Nurse Karen Douglas", "Internal review: do not include medication refusal details in external ETA text.", "2026-07-23T07:44:00-04:00", false)],
                []),
            new(
                "thread-sun-pharmacy-refill",
                "tenant-sunrise",
                "facility-sun-trenton",
                "person-sun-0001",
                "CareRx refill clarification",
                "partner",
                "David Chen",
                "Assigned pharmacy partner for refill transaction only; no unrestricted participant chart access.",
                "in-app",
                "email",
                "previewed",
                "Please confirm refill delivery window for the assigned Sunrise transaction. Use secure thread for any clarification.",
                "Partner sees assigned refill request, delivery reconciliation, and discrepancy state only.",
                [
                    new("recipient-authority", "Partner transaction scope verified", "urgent", true),
                    new("privacy-preview", "Preview excludes unrelated clinical and family details", "important", true),
                    new("preference-policy", "In-app secure thread selected for partner message", "normal", true),
                    new("disclosure-audit", "Disclosure audit required at send", "important", false)
                ],
                [new("2026-07-23T08:11:00-04:00", "in-app", "queued", "Partner clarification draft waiting on disclosure audit.")],
                [new("David Chen", "CareRx can deliver by 2:00 PM once discrepancy is reconciled.", "2026-07-23T08:07:00-04:00", false)],
                [])
        };
        var partnerRequests = new List<PartnerServiceRequest>
        {
            new(
                "partner-req-sun-pharmacy-refill",
                "tenant-sunrise",
                "facility-sun-trenton",
                "CareRx Demo Pharmacy",
                "pharmacy",
                "user-david-chen",
                "John Smith",
                "Medication refill and delivery reconciliation",
                "offered",
                "Today 14:00",
                "David Chen sees refill request, delivery window, discrepancy note, and secure thread only.",
                "ready",
                "pending",
                [
                    new("scope", "Partner transaction scope verified", "urgent", false),
                    new("credential", "Partner contract, insurance, and BAA active", "important", false),
                    new("quantity", "Quantity discrepancy requires center reconciliation", "urgent", false),
                    new("invoice", "Invoice match waits for delivery confirmation", "important", false)
                ],
                [new("2026-07-23T08:05:00-04:00", "Nurse Karen Douglas", "offer-partner-request", "Refill request offered to CareRx with minimum necessary details.")]),
            new(
                "partner-req-sun-wheelchair-trip",
                "tenant-sunrise",
                "facility-sun-depot",
                "Garden State Accessible Transport",
                "transportation",
                "user-david-chen",
                "Mary Johnson",
                "Wheelchair-accessible return trip",
                "accepted",
                "Today 15:30",
                "Partner sees trip assignment, pickup/drop-off, mobility requirements, and delay message only.",
                "sent",
                "not-started",
                [
                    new("scope", "Trip assignment scope verified", "urgent", true),
                    new("credential", "Vehicle and driver credential packet active", "important", true),
                    new("clarification", "Aide requirement clarification open", "important", false),
                    new("invoice", "Invoice not started until trip completion", "normal", false)
                ],
                [new("2026-07-23T07:55:00-04:00", "Maria Lopez", "accept-partner-request", "Accessible vehicle accepted for return trip.")]),
            new(
                "partner-req-sun-equipment-repair",
                "tenant-sunrise",
                "facility-sun-hamilton",
                "HealthEquip Demo Supply",
                "equipment",
                "user-david-chen",
                "Facility equipment pool",
                "Lift battery replacement",
                "retry-queued",
                "Tomorrow 09:00",
                "Supplier sees facility equipment ticket and service location only.",
                "retry-queued",
                "not-started",
                [
                    new("scope", "Facility equipment scope verified", "important", true),
                    new("credential", "Supplier insurance active", "important", true),
                    new("integration", "Partner API unavailable; manual portal fallback ready", "urgent", false),
                    new("invoice", "Invoice not started until repair completion", "normal", false)
                ],
                [new("2026-07-23T06:40:00-04:00", "System", "queue-partner-retry", "Partner API unavailable; request retained for retry.")])
        };
        var familyPortals = new List<FamilyPortalState>
        {
            new(
                "family-portal-elaine-carter",
                "tenant-brightpath",
                "user-elaine-carter",
                "person-bp-client-0001",
                [
                    new(
                        "person-bp-client-0001",
                        "Emily Carter",
                        "Mother and legal guardian",
                        "active",
                        "2027-06-30",
                        ["scheduling", "transport", "signature", "billing", "care-updates", "messages", "sharing"],
                        ["raw session notes", "internal investigation", "staff-only billing edits"],
                        "Today 10:00-13:00 ABA session confirmed; reschedule requests route to scheduling review.",
                        "Family pickup; no vendor route. Pickup PIN active through 2026-12-31.",
                        "Elaine Carter and Robert Carter authorized; expired aunt pickup removed from handoff list.",
                        [
                            new("fam-sig-emily-plan", "ABA treatment plan consent", "v2026.07", "Today 17:00", "signature", "due", null),
                            new("fam-sig-emily-privacy", "Portal privacy and communication preferences", "v2026.07", "Jul 30", "sharing", "pending-review", null)
                        ],
                        [
                            new("fam-upd-emily-goal", "Approved goal progress", "Emily used the visual schedule in 4 of 5 transitions and tolerated one protocol update. Raw trial data remains internal.", "Dr. Maya Patel", "2026-07-23T15:30:00-04:00", ["goal-transition-2026-07-23", "bcba-review-1482"]),
                            new("fam-upd-emily-session", "Today schedule note", "Session remains on time. Staff will review the plan-signature task before billing release.", "Sarah Nguyen", "2026-07-23T11:15:00-04:00", ["schedule-bp-0182"])
                        ],
                        "$86.40 family responsibility after payer estimate; July statement ready.",
                        2,
                        [
                            new("fam-feedback-emily-comfort", "Care experience", "important", "Please review the transition handoff language for pickup; Emily was upset by a schedule wording change.", "draft", "Elaine Carter draft", "available", null),
                            new("fam-feedback-emily-billing", "Billing question", "normal", "Question about the July copay estimate and the signed-note billing hold.", "draft", "Elaine Carter draft", "none", null)
                        ],
                        [
                            new("fam-share-emily-school", "Share approved plan summary with school BCBA", "active", "Expires 2026-12-31; approved plan summary only."),
                            new("fam-share-emily-grandparent", "Add grandparent schedule-only view", "requested", "Staff review pending; no clinical or billing details.")
                        ]),
                    new(
                        "person-bp-client-0002",
                        "Jason Morris",
                        "Temporary caregiver contact",
                        "limited",
                        "2026-08-15",
                        ["scheduling", "messages"],
                        ["signature", "billing", "care-updates", "sharing", "diagnostic documents"],
                        "Tomorrow 09:30 center session uncovered; family can request alternate time for staff review.",
                        "Vendor route pending driver assignment; privacy-safe ETA will appear after dispatch.",
                        "Elaine can view schedule alerts only; pickup release requires Danielle Morris approval.",
                        [
                            new("fam-sig-jason-auth", "Authorization renewal acknowledgement", "v2026.07", "Jul 31", "signature", "blocked", null)
                        ],
                        [
                            new("fam-upd-jason-schedule", "Schedule review needed", "Staff are reviewing uncovered session options. Clinical and billing details remain restricted.", "Angela Reed", "2026-07-23T14:05:00-04:00", ["schedule-bp-0441"])
                        ],
                        "Billing details hidden for this dependent.",
                        1,
                        [
                            new("fam-feedback-jason-route", "Schedule and transport", "urgent", "Need staff review of tomorrow route because pickup authority is unclear.", "draft", "Elaine Carter draft", "none", null)
                        ],
                        [
                            new("fam-share-jason-school", "Request school coordination view", "blocked", "Current authority allows scheduling messages only.")
                        ])
                ])
        };
        var adminAccessProfiles = new List<AdminAccessProfile>
        {
            new("user-raj-mehta", "tenant-sunrise", "Raj Mehta", "raj.mehta@formulabz.example", "active", ["Demo Navigator", "Configuration Admin", "Executive Analyst"], ["All Sunrise facilities", "Cross-tenant demo boundary"], 23, "verified", "Today 07:52", [new("effective-preview", "Effective access preview current", "important", false), new("self-elevation", "Self-elevation requires independent approval", "urgent", true), new("toxic-combination", "Billing submit plus incident close blocked", "urgent", true)], [new("sess-raj-desktop", "Windows desktop", "New Jersey", "2 min ago", "active"), new("sess-raj-tablet", "iPad review station", "Trenton center", "Yesterday", "active")], null),
            new("user-maria-lopez", "tenant-sunrise", "Maria Lopez", "maria.lopez@sunrise.example", "active", ["Center Administrator", "Transportation Dispatcher", "Billing Viewer"], ["Sunrise Trenton", "Sunrise Hamilton", "Sunrise Fleet Depot"], 18, "verified", "Today 08:03", [new("effective-preview", "Effective access preview current", "important", false), new("toxic-combination", "Would become toxic with Incident Closer", "urgent", false)], [new("sess-maria-laptop", "Chrome laptop", "Trenton center", "5 min ago", "active"), new("sess-maria-phone", "iPhone mobile", "Hamilton center", "35 min ago", "active")], null),
            new("user-david-chen", "tenant-sunrise", "David Chen", "david.chen@carerx.example", "active", ["Partner Portal User"], ["Assigned partner transactions only"], 3, "required", "Today 06:58", [new("effective-preview", "Partner scope preview required", "urgent", false), new("external-user", "External user cannot receive facility admin bundle", "urgent", true)], [new("sess-david-portal", "Partner portal browser", "CareRx office", "1 hour ago", "active")], null)
        };
        var authUsers = new List<AuthUser>
        {
            new("user-raj-mehta", "user-raj-mehta", "tenant-sunrise", "Raj Mehta", "raj.mehta@formulabz.example", "DevRaj@50009", "Demo navigator, configuration admin, executive analyst", false, Permissions["user-raj-mehta"]),
            new("user-maria-lopez", "user-maria-lopez", "tenant-sunrise", "Maria Lopez", "maria.lopez@sunrise.example", "DevMaria@50009", "Center admin, intake, dispatcher, compliance, billing viewer", false, Permissions["user-maria-lopez"]),
            new("user-maya-patel", "user-maya-patel", "tenant-brightpath", "Dr. Maya Patel", "maya.patel@brightpath.example", "DevMaya@50009", "Clinical director, treatment planning, AI review", false, Permissions["user-maya-patel"]),
            new("user-sarah-nguyen", "user-sarah-nguyen", "tenant-brightpath", "Sarah Nguyen", "sarah.nguyen@brightpath.example", "DevSarah@50009", "RBT service delivery and documentation", false, Permissions["user-sarah-nguyen"]),
            new("user-luis-ramirez", "user-luis-ramirez", "tenant-sunrise", "Luis Ramirez", "luis.ramirez@sunrise.example", "DevLuis@50009", "Driver, assigned route only", false, Permissions["user-luis-ramirez"]),
            new("user-james-carter", "user-james-carter", "tenant-horizon", "James Carter", "james.carter@horizon.example", "DevJames@50009", "IDD director, compliance and medication oversight", false, Permissions["user-james-carter"]),
            new("user-david-chen", "user-david-chen", "tenant-sunrise", "David Chen", "david.chen@carerx.example", "DevDavid@50009", "Partner portal user", false, Permissions["user-david-chen"]),
            new("user-elaine-carter", "user-elaine-carter", "tenant-brightpath", "Elaine Carter", "elaine.carter@family.example", "DevElaine@50009", "Family portal access", false, Permissions["user-elaine-carter"])
        };
        var intakeConfigurations = new List<IntakeConfigurationState>
        {
            new(
                "intake-config-sunrise-trenton",
                "tenant-sunrise",
                "facility-sun-trenton",
                "Adult day center",
                "Adult Day with Transportation, Medication, Meals, and Memory Support",
                "validated",
                [
                    new("sun-intake-sec-person", "Person and family contacts", true, "All adult day enrollments"),
                    new("sun-intake-sec-clinical", "Clinical and support screening", true, "Health profile, fall risk, wandering, ADL support"),
                    new("sun-intake-sec-transport", "Transportation and pickup authority", true, "Programs with organization-operated or overflow transport"),
                    new("sun-intake-sec-medication", "Medication and nurse review", true, "Medication-capable day and memory services"),
                    new("sun-intake-sec-meals", "Dietary and meal accommodations", true, "Meals and hydration workflows")
                ],
                [
                    new("intake-channel-family-portal", "Family portal referral", true, "Intake Coordinator", 2),
                    new("intake-channel-hospital-fax", "Hospital / discharge fax", true, "Clinical Intake Reviewer", 1),
                    new("intake-channel-payer-roster", "Payer roster import", true, "Authorization Specialist", 4)
                ],
                [
                    new("intake-doc-demographics", "Demographics face sheet", "referral", true, "provider"),
                    new("intake-doc-order", "Service order / referral order", "referral", true, "provider"),
                    new("intake-doc-diagnostic", "Diagnostic / clinical packet", "eligibility", true, "provider"),
                    new("intake-doc-insurance", "Insurance eligibility proof", "eligibility", true, "payer"),
                    new("intake-doc-consent", "Admission consent set", "enrollment", true, "family")
                ],
                [
                    new("intake-dup-dob-name", "Exact DOB + legal name match", "hard-stop", true),
                    new("intake-dup-guardian-phone", "Guardian phone + participant first/last name", "review", true)
                ],
                [
                    new("intake-stage-referral", "Referral", "Intake Coordinator", 8, false),
                    new("intake-stage-screening", "Screening", "Clinical Intake Reviewer", 24, true),
                    new("intake-stage-eligibility", "Eligibility", "Authorization Specialist", 48, false),
                    new("intake-stage-enrollment", "Enrollment", "Facility Administrator", 24, false)
                ],
                [
                    new("intake-route-missing-docs", "Missing required document", ["Intake Coordinator", "Document Specialist"], 4),
                    new("intake-route-duplicate-hit", "Duplicate review candidate", ["Intake Coordinator", "Compliance Reviewer"], 2)
                ],
                new("Urgency + payer authorization readiness + facility fit", 14, 5),
                new(true, true, true),
                [
                    new("sun-auth-eligibility", "Eligibility decision", "Authorization Specialist", false),
                    new("sun-auth-memory", "Memory support acceptance", "Nurse Reviewer", true),
                    new("sun-auth-enrollment", "Enrollment activation", "Facility Administrator", true)
                ],
                [
                    new("sun-sim-missing-docs", "Missing document routing", "ready", "Family and hospital-source requests create document follow-up tasks."),
                    new("sun-sim-pickup-authority", "Pickup authority validation", "ready", "Transport handoff authority is generated before first service."),
                    new("sun-sim-medication-depth", "Medication operating depth", "ready", "Enrollment path enables full administration rather than profile-only.")
                ],
                [
                    new("channel-required", "At least one referral channel must remain enabled.", "urgent", true),
                    new("document-gate", "Referral stage must require source evidence before eligibility review.", "urgent", true),
                    new("duplicate-hard-stop", "At least one duplicate rule must hard-stop unsafe merges.", "important", true),
                    new("enrollment-owner", "Enrollment stage must have an explicit accountable owner.", "important", true)
                ],
                [
                    "3 referral channels are active for Sunrise Trenton Adult Day Center.",
                    "5 required documents govern referral, eligibility, and enrollment movement.",
                    "Adult day intake generates transportation, medication, meals, and family coordination tasks before activation."
                ]),
            new(
                "intake-config-brightpath-home",
                "tenant-brightpath",
                "facility-bp-home",
                "Home/community service-area facility",
                "ABA Home, School, and Community Intake",
                "validated",
                [
                    new("bp-home-sec-service-area", "Service area and geography", true, "Home/community matching and travel"),
                    new("bp-home-sec-school", "School/community setting details", true, "School ABA and community ABA"),
                    new("bp-home-sec-caregiver", "Caregiver schedule and home access", true, "In-home service start readiness"),
                    new("bp-home-sec-evv", "EVV and community verification", true, "Low-connectivity mobile service delivery")
                ],
                [
                    new("bp-home-channel-family", "Family self-referral", true, "Home Intake Coordinator", 4),
                    new("bp-home-channel-school", "School district referral", true, "Community Intake Reviewer", 8)
                ],
                [
                    new("bp-home-doc-diagnostic", "Diagnostic evaluation", "eligibility", true, "provider"),
                    new("bp-home-doc-address", "Primary service location verification", "referral", true, "family"),
                    new("bp-home-doc-school", "School release / coordination consent", "referral", true, "family"),
                    new("bp-home-doc-auth", "Authorization baseline", "eligibility", true, "payer")
                ],
                [
                    new("bp-home-dup-dob-name", "DOB + legal name match", "hard-stop", true),
                    new("bp-home-dup-address", "Shared address + guardian + DOB month/year", "review", true)
                ],
                [
                    new("bp-home-stage-referral", "Referral", "Home Intake Coordinator", 12, false),
                    new("bp-home-stage-screening", "Screening", "Community Intake Reviewer", 24, false),
                    new("bp-home-stage-enrollment", "Enrollment", "Clinical Director", 24, false)
                ],
                [
                    new("bp-home-route-travel", "Out-of-area or travel concern", ["Community Intake Reviewer", "Scheduler"], 8),
                    new("bp-home-route-evv", "EVV exception or community-setting constraint", ["Operations Lead"], 6)
                ],
                new("Clinical urgency + geography + caregiver continuity", 7, 0),
                new(true, true, false),
                [
                    new("bp-home-auth-eligibility", "Home/community eligibility", "Clinical Director", false),
                    new("bp-home-auth-enrollment", "Community service activation", "Operations Lead", true)
                ],
                [
                    new("bp-home-sim-geography", "Geographic service area validation", "ready", "Out-of-area addresses route for manual review."),
                    new("bp-home-sim-evv", "EVV/mobile coverage simulation", "ready", "First service requirements include community EVV and offline note handling.")
                ],
                [
                    new("channel-required", "At least one referral channel must remain enabled.", "urgent", true),
                    new("document-gate", "Referral stage must require source evidence before eligibility review.", "urgent", true),
                    new("duplicate-hard-stop", "At least one duplicate rule must hard-stop unsafe merges.", "important", true),
                    new("enrollment-owner", "Enrollment stage must have an explicit accountable owner.", "important", true)
                ],
                [
                    "Home/community intake requires geography, school/community context, and EVV readiness.",
                    "Service location verification and school releases are required before eligibility review.",
                    "Community activation creates first-visit travel and EVV readiness tasks automatically."
                ]),
            new(
                "intake-config-horizon-maple",
                "tenant-horizon",
                "facility-hor-maple",
                "Group home / residential",
                "IDD Residential and Community Intake",
                "validated",
                [
                    new("hor-res-sec-person", "Person-centered outcomes and support needs", true, "IDD and residential placements"),
                    new("hor-res-sec-residential", "Residential operations and household fit", true, "Shift, room/bed, appointments, personal funds"),
                    new("hor-res-sec-guardian", "Guardian and legal authority", true, "Guardian approvals, visitation, consents"),
                    new("hor-res-sec-community", "Community participation and transport profile", true, "Day/community supports and outings")
                ],
                [
                    new("hor-res-channel-coordinator", "Service coordinator referral", true, "IDD Intake Coordinator", 8),
                    new("hor-res-channel-state", "State / waiver placement referral", true, "IDD Program Director", 12)
                ],
                [
                    new("hor-res-doc-plan", "ISP / person-centered plan", "eligibility", true, "provider"),
                    new("hor-res-doc-guardian", "Guardianship / legal authority documents", "referral", true, "family")
                ],
                [
                    new("hor-res-dup-identity", "State program identity overlap", "hard-stop", true),
                    new("hor-res-dup-guardian", "Guardian + DOB overlap", "review", true)
                ],
                [
                    new("hor-res-stage-referral", "Referral", "IDD Intake Coordinator", 24, false),
                    new("hor-res-stage-eligibility", "Eligibility", "IDD Program Director", 72, false),
                    new("hor-res-stage-enrollment", "Enrollment", "Residential Administrator", 48, false)
                ],
                [
                    new("hor-res-route-guardian", "Guardian document gap", ["IDD Intake Coordinator", "Compliance Reviewer"], 8),
                    new("hor-res-route-household", "Household compatibility concern", ["Residential Administrator", "IDD Program Director"], 12)
                ],
                new("Risk, waiver urgency, and household compatibility", 21, 0),
                new(true, true, false),
                [
                    new("hor-res-auth-eligibility", "Residential eligibility", "IDD Program Director", false),
                    new("hor-res-auth-placement", "Placement activation", "Residential Administrator", true)
                ],
                [
                    new("hor-res-sim-household", "Household fit simulation", "ready", "Room/bed, staffing competency, and medication depth checks run before placement."),
                    new("hor-res-sim-funds", "Personal funds governance", "ready", "Personal-funds setup and SoD tasks are generated for new placements.")
                ],
                [
                    new("channel-required", "At least one referral channel must remain enabled.", "urgent", true),
                    new("document-gate", "Referral stage must require source evidence before eligibility review.", "urgent", true),
                    new("duplicate-hard-stop", "At least one duplicate rule must hard-stop unsafe merges.", "important", true),
                    new("enrollment-owner", "Enrollment stage must have an explicit accountable owner.", "important", true)
                ],
                [
                    "Residential intake requires person-centered outcome, household fit, guardian authority, and community participation sections.",
                    "Placement activation creates residential operations, funds, and transport follow-up tasks before the first shift."
                ])
        };
        var participantManagement = new List<ParticipantManagementState>
        {
            new(
                "pm-brightpath",
                "tenant-brightpath",
                "person-bp-client-0001",
                [
                    new(
                        "person-bp-client-0001",
                        "Emily Carter",
                        "BP-0001",
                        "Garden State Family Health",
                        "active",
                        "review",
                        [
                            new("rel-emily-elaine", "Elaine Carter", "Mother", ["clinical", "scheduling", "signature", "billing"], "2027-06-30", "active"),
                            new("rel-emily-school", "North Brunswick School BCBA", "School partner", ["approved-plan-summary"], "2026-12-31", "review-required")
                        ],
                        [
                            new("tl-emily-plan", "2026-07-23 15:30", "Plan review approved", "BCBA approved goal update and released family-safe summary.", "family-approved"),
                            new("tl-emily-auth", "2026-07-22 11:05", "Authorization letter indexed", "Current authorization source attached to billing evidence chain.", "staff"),
                            new("tl-emily-alert", "2026-07-21 09:10", "Protocol change pending", "Protected clinical rationale remains staff-only until review closes.", "restricted")
                        ],
                        [
                            new("merge-emily-legacy", "Emily Carter legacy intake duplicate", ["Same DOB", "Same guardian", "Princeton referral matched to Newark active record"], "open")
                        ]),
                    new(
                        "person-bp-client-0002",
                        "Jason Morris",
                        "BP-0002",
                        "NJ Community Medicaid Demo Plan",
                        "active",
                        "high",
                        [
                            new("rel-jason-danielle", "Danielle Morris", "Guardian", ["clinical", "scheduling", "transport", "billing"], "2027-03-31", "active")
                        ],
                        [
                            new("tl-jason-auth", "2026-07-23 13:05", "Authorization risk flagged", "Seven future sessions will be non-billable without renewal.", "staff"),
                            new("tl-jason-schedule", "2026-07-23 08:40", "Uncovered session created", "Scheduling queue linked to authorization renewal workflow.", "staff")
                        ],
                        [
                            new("merge-jason-newark", "Jason Morris Newark referral duplicate", ["Matching Medicaid ID fragment", "Overlapping active payer"], "open")
                        ])
                ]),
            new(
                "pm-sunrise",
                "tenant-sunrise",
                "person-sun-0001",
                [
                    new(
                        "person-sun-0001",
                        "John Smith",
                        "SUN-0001",
                        "SeniorCare Day Services Contract",
                        "active",
                        "none",
                        [
                            new("rel-john-priya", "Priya Smith", "Daughter", ["health", "schedule", "transport"], "2027-01-31", "active"),
                            new("rel-john-mark", "Mark Smith", "Son", ["billing-only"], "2026-10-31", "active")
                        ],
                        [
                            new("tl-john-eta", "2026-07-23 16:10", "Family ETA message", "Minimum-necessary route delay update sent.", "family-approved"),
                            new("tl-john-med", "2026-07-23 10:45", "Medication refusal draft", "Internal nurse review still open.", "restricted")
                        ],
                        [])
                ])
        };

        return new DemoSeed
        {
            Lookups = new LookupPacket(
                [new("lt-facility-type", "facility-type", "Facility Type"), new("lt-program-type", "program-type", "Program Type"), new("lt-severity", "severity", "Severity"), new("lt-workflow-outcome", "workflow-outcome", "Workflow Outcome")],
                [
                    new("lv-sev-urgent", "lt-severity", "urgent", "Urgent"),
                    new("lv-sev-critical", "lt-severity", "critical", "Critical"),
                    new("lv-fac-adult", "lt-facility-type", "adult-day-center", "Adult Day Center"),
                    new("lv-prog-memory", "lt-program-type", "memory-support", "Memory Support"),
                    new("lv-wf-draft", "lt-workflow-outcome", "draft-saved", "Draft Saved"),
                    new("lv-wf-review", "lt-workflow-outcome", "review-required", "Review Required"),
                    new("lv-wf-submit", "lt-workflow-outcome", "submitted", "Submitted"),
                    new("lv-wf-reauth", "lt-workflow-outcome", "reauthenticated", "Reauthenticated"),
                    new("lv-wf-sync", "lt-workflow-outcome", "queued-sync", "Queued for Sync")
                ]),
            Tenants = tenants,
            Facilities = facilities,
            Participants = participants,
            WorkItems = work,
            Operations = operations,
            Drafts = drafts,
            Scenarios = scenarios,
            AuditEvents = auditEvents,
            WorkflowFieldEdits = [],
            WorkflowRuns = workflowRuns,
            StorageItems = storageItems,
            AiVoiceJobs = aiVoiceJobs,
            ScreenSpecs = BuildScreenSpecs(),
            TemplateSetups = templateSetups,
            FailureSimulations = failureSimulations,
            MorningBriefs = morningBriefs,
            SecureThreads = secureThreads,
            PartnerRequests = partnerRequests,
            FamilyPortals = familyPortals,
            AdminAccessProfiles = adminAccessProfiles,
            ParticipantManagement = participantManagement,
            IntakeConfigurations = intakeConfigurations,
            AuthUsers = authUsers
        };
    }

    static List<ScreenOperationalSpec> BuildScreenSpecs() =>
    [
        Spec("work", "SCR-WORK-001 through SCR-WORK-007", "/work", "work.view", "M-Full", ["overview", "task queue", "approvals", "exceptions", "drafts", "recommendations", "calendar"], ["deduplicated work queue", "role routing reasons", "priority actions", "draft resume strip"], "Compact rows with direct actions.", "One queue aggregates all valid roles.", "Search, grouped context, due and owner stay visible.", "High-risk dismissal requires reason.", "Minimum necessary task projection.", "Draft and recommendation actions preserve local state.", "45 visible active work items from a larger seeded queue."),
        Spec("company", "SCR-ORG-001 through SCR-ORG-007", "/company", "company.view", "M-ViewApprove", ["company overview", "facility directory", "organization admin", "facility workspace", "setup", "programs", "favorites"], ["facility comparison grid", "program rollup", "scope tags", "setup checklist"], "Dense company/facility rows.", "Company terminology stays user-facing.", "Facility scope can switch in place.", "Setup blocks missing facility facts.", "Scoped company permissions and audit.", "Setup progress autosaves.", "14 facilities across 3 tenants."),
        Spec("participants", "SCR-PER-001 through SCR-PER-006", "/people/participants", "people.view", "M-Full", ["participant list", "record workspace", "edit person", "relationships", "duplicate merge", "timeline"], ["participant table", "relationship authority drawer", "risk badges", "timeline preview"], "Compact participant identity rows.", "Drawer preserves context.", "Search covers identity and payer facts.", "Duplicate and authority gates surface.", "Family/partner data trimming enforced.", "Person edits remain drafts before submit.", "400+ participants seeded."),
        Spec("intake", "SCR-INT-001 through SCR-INT-008", "/intake", "intake.view", "M-Full", ["pipeline", "referral wizard", "case workspace", "document checklist", "eligibility", "waitlist", "enrollment", "transfer/discharge"], ["stage board", "duplicate review", "eligibility gate", "document checklist"], "Pipeline rows show blockers.", "Draft before eligibility completion.", "Checklist next to decision fields.", "Missing docs block eligibility.", "Diagnostic documents scoped.", "Uploads queue during storage outage.", "Dozens of referrals across stages."),
        Spec("operations", "SCR-DEL-001 through SCR-DEL-008 and SCR-ADC-001", "/operations", "service.submit", "M-Full", ["daily command center", "attendance", "service delivery", "EVV review", "note editor", "claim readiness", "handoff"], ["attendance board", "service exception grid", "note gate", "family update preview"], "Command rows emphasize exceptions.", "Cross-links to medication, incidents, billing, family.", "Record/review/communicate/submit flow.", "Final records require evidence gates.", "Clinical and billing actions separated.", "Service drafts replay after sync.", "Hundreds of attendance/service records."),
        Spec("schedule", "SCR-SCH-001 through SCR-SCH-006", "/schedule", "scheduling.view", "M-Simplified", ["daily schedule", "weekly scheduler", "uncovered queue", "capacity planner", "availability", "group activity"], ["schedule grid", "credential gate", "authorization check", "capacity lane"], "Dense appointment rows.", "Mobile agenda rather than shrunken grid.", "Uncovered queue beside eligible staff.", "Placement checks credentials and capacity.", "Scoped scheduling permission.", "Stale versions warn before save.", "Large daily/weekly seeded schedule."),
        Spec("transport", "SCR-TRN-001 through SCR-TRN-009", "/transport/dispatch", "transport.dispatch", "M-Full", ["dispatch board", "route templates", "run workspace", "driver mobile", "handoff", "fleet", "qualifications", "billing", "performance"], ["route board", "driver qualification gate", "vehicle capacity check", "family ETA queue"], "Dense dispatch rows.", "Driver mobile has route controls.", "Replacement and ETA in same context.", "Credential and vehicle checks block assignment.", "Assigned-trip minimum necessary.", "ETA and boarding queue offline.", "Multiple routes, vehicles, drivers, aides, passengers."),
        Spec("medication", "SCR-MED-001 through SCR-MED-007", "/medication", "medication.review", "M-Full", ["dashboard", "profile", "pass", "order change", "pharmacy requests", "delivery reconciliation", "controlled count"], ["pass grid", "identity check", "order validation", "controlled inventory panel"], "Safety-readable compact rows.", "Wrong person/order prevention.", "Refusal and incident actions adjacent.", "Administration requires identity/order/reason.", "Medication finalization audited.", "Offline pass submit waits for sync.", "Orders, passes, exceptions and counts seeded."),
        Spec("incidents", "SCR-INC-001 through SCR-CMP-001", "/incidents", "incident.triage", "M-Full", ["quick report", "workspace", "triage", "investigation", "reportability", "complaint/grievance"], ["quick report wizard", "triage checklist", "voice provenance", "reportability gate"], "Safety actions above narratives.", "Mobile quick report to workspace.", "Voice/evidence visible in triage.", "Close blocked by missing facts.", "Serious close requires SoD.", "Transcript stays with draft.", "Incident and complaint states seeded."),
        Spec("capa", "SCR-CAPA-001 through SCR-CAPA-005", "/capa", "capa.manage", "M-Full", ["CAPA list", "workspace", "root cause builder", "action grid", "effectiveness review"], ["five whys", "action owner grid", "evidence tracker", "effectiveness gate"], "CAPA rows show owner/evidence/status.", "Incident context preserved.", "Root cause/action/review in one workspace.", "Closure waits for evidence.", "Independent reviewer enforced.", "Evidence upload draftable.", "CAPA records span all lifecycle states."),
        Spec("billing", "SCR-BIL-001 through SCR-BIL-010", "/billing", "billing.view", "M-ViewApprove", ["authorization dashboard", "authorization workspace", "renewal", "claim readiness", "batch builder", "claims", "claim detail", "denial appeal", "private pay", "expense reconciliation"], ["authorization ledger", "claim blocker grid", "batch controls", "denial appeal review"], "Billing rows show value/blocker/payer.", "Blockers link to evidence.", "Resolve/build/simulate/review flow.", "Claim submit requires final evidence.", "Billing submit protected.", "Payer outage creates retry queue.", "Seeded claim value across states."),
        Spec("documents", "SCR-DOC-001 through SCR-KB-004", "/documents", "documents.view", "M-Full", ["document center", "upload/scan", "viewer", "version retention", "knowledge center", "publisher", "acknowledgment", "RAG assistant"], ["object lifecycle", "scan queue", "version history", "retention/legal hold"], "Rows show owner/sensitivity/state.", "Lifecycle states explicit.", "Metadata before binary succeeds.", "Availability requires scan and retention.", "Visibility follows sensitivity.", "Storage outage queues upload.", "Document states seeded."),
        Spec("partners", "SCR-PRT-001 through SCR-PRT-010", "/partners", "partner.manage", "M-Full", ["directory", "workspace", "relationship setup", "user admin", "assignment", "portal home", "assignment detail", "invoice reconciliation", "SLA", "integration monitor"], ["partner directory", "request assignment", "invoice reconciliation", "SLA monitor"], "Partner SLA/invoice rows.", "Transaction-specific scope.", "Actions grouped by assignment.", "Setup requires data sharing limits.", "Portal users see assigned work only.", "Integration failures retry.", "Partner assignments and invoices seeded."),
        Spec("family", "SCR-FAM-001 through SCR-FAM-010", "/family", "family.access", "M-Full", ["home", "dependent switcher", "schedule", "transport tracking", "forms", "care updates", "messages", "billing", "sharing", "feedback"], ["dependent selector", "privacy preview", "signature queue", "secure messages"], "Comfortable but compact family rows.", "Authority visible before actions.", "Dependent-centered grouping.", "Signatures require authority.", "Only approved progress visible.", "Uploads/forms can pend.", "Family dependents, forms, transport, threads seeded."),
        Spec("analytics", "SCR-AI-001 through SCR-ANA-001 through SCR-ANA-005", "/analytics", "reports.view", "M-ViewApprove", ["morning brief", "analytics dashboard", "saved reports", "designer", "export center", "AI usage"], ["brief cards with tables", "report filters", "recommendation review", "export audit"], "Insights have table evidence.", "Recommendations become drafts.", "Saved reports run on mobile.", "Designer uses approved formulas.", "Exports audited and scoped.", "AI outage preserves manual reporting.", "Analytics and export examples seeded."),
        Spec("plans", "SCR-PLAN-001 through SCR-PLAN-007", "/plans", "plans.view", "M-Full", ["assessment library", "assessment workspace", "plan list", "plan editor", "review and signature", "goal detail", "plan compliance queue"], ["assessment version selector", "plan goal grid", "signature queue", "compliance gate"], "Plan rows show assessment/signature/goal state.", "Historical versions remain reproducible.", "Goal evidence and signatures stay visible.", "Finalization requires approvals and signatures.", "Plan edits are scoped and audited.", "Plan drafts preserve offline warnings.", "Plan and assessment rows cover due/draft/signature states."),
        Spec("services", "SCR-SVC-001 through SCR-SVC-003", "/services", "services.manage", "D-Preferred", ["service catalog", "service definition editor", "service package composer"], ["service definition grid", "payer mapping panel", "credential requirement matrix", "package conflict validator"], "Service rows expose rates/units/credentials.", "Packages are governed definitions.", "Conflicts sit beside publish actions.", "Publish blocks missing mappings.", "Service changes require permission.", "Draft versions survive failed validation.", "Service rows include active/draft/rate/package states."),
        Spec("workforce", "SCR-WF-001 through SCR-WF-008", "/workforce", "workforce.view", "M-Simplified", ["staff directory", "employee workspace", "multi-role assignment editor", "credential matrix", "credential detail", "availability and time-off", "time review and payroll export", "delegation and coverage"], ["staff directory table", "credential matrix", "multi-role editor", "delegation coverage board"], "Workforce rows show credentials/delegation/risk.", "Findings link to scheduling decisions.", "Role preview and coverage stay adjacent.", "Assignments block expired credentials.", "Role/delegation changes are audited.", "Coverage drafts preserve sync warnings.", "Workforce rows cover credential/delegation/payroll states."),
        Spec("notifications", "SCR-NOT-001 through SCR-COM-005", "/notifications", "notifications.manage", "M-Full", ["notification center", "notification preferences", "on-call schedule", "secure inbox", "secure thread", "compose message", "delivery disclosure audit", "external reminder sequence"], ["notification queue", "preference editor", "secure thread panel", "disclosure audit grid"], "Rows show delivery/preference/disclosure state.", "One delivery shows many routing reasons.", "Preference and audit actions are adjacent.", "External messages require privacy preview.", "Notification search trims unauthorized data.", "Failures route to retry/escalation.", "Notification rows cover queued/delivered/escalated states."),
        Spec("compliance", "SCR-COMP-001 through SCR-COMP-009", "/compliance", "compliance.view", "M-ViewApprove", ["compliance dashboard", "profile setup", "requirement registry", "rule review and attestation", "compliance calendar", "evidence packet builder", "internal audit", "survey response", "risk register"], ["requirement registry table", "evidence packet builder", "survey finding board", "risk register grid"], "Compliance rows show rule/evidence/risk.", "Findings, CAPA, packets and risks connect.", "Owners can assign/build/attest/update.", "Closure requires evidence and independence.", "Restricted evidence requires authority.", "Upload failures create queued recovery.", "Compliance rows cover evidence/finding/risk states."),
        Spec("configuration", "SCR-CFG-001 through SCR-CFG-009", "/configuration", "configuration.publish", "D-Preferred", ["questionnaire", "template library", "composer", "guided configuration", "inspector", "role/device preview", "simulation", "publish", "promotion"], ["template questionnaire", "conflict validator", "role/device preview", "publish attestation"], "Dense editor with validation panels.", "Template-first guided setup.", "Preview beside validation.", "Publish requires simulation and attestation.", "Publish protected by reauth.", "Snapshots survive failed publish.", "Template records include draft/published/superseded."),
        Spec("admin", "SCR-ADM-001 through SCR-ADM-005 and access requirements", "/admin", "users.manage", "D-Preferred", ["users and access", "role bundles", "feature entitlements", "integration configuration", "notification policy"], ["effective access preview", "toxic combination review", "role bundle editor", "session revoke"], "Admin rows show scope/risk/action.", "Effective preview before save.", "Bundles first; expert editing guarded.", "Last-admin and toxic checks.", "No self-elevation approval.", "Permission cache invalidates.", "Multi-tenant, multi-role access seeded.")
    ];

    static ScreenOperationalSpec Spec(string screenId, string documentRef, string routeFamily, string primaryPermission, string mobileMode, string[] pageFamilies, string[] componentFamilies, string uiPass, string uxPass, string easePass, string validationPass, string securityPass, string recoveryPass, string volumeTarget) =>
        new(screenId, documentRef, routeFamily, primaryPermission, mobileMode, pageFamilies, componentFamilies, uiPass, uxPass, easePass, validationPass, securityPass, recoveryPass, volumeTarget);

    static WorkflowScenario Scenario(string id, string tenantId, string name, string workspace, string[] steps, string[] validationFindings, string[] securityFindings, string mobileMode) =>
        new(id, tenantId, name, workspace, Math.Min(2, steps.Length - 1), steps, validationFindings, securityFindings, mobileMode);

    static WorkflowRun Run(string id, string tenantId, string facilityId, string scenarioId, string name, string participantName, string primaryActor, string workspace, string status) =>
        new(
            id,
            tenantId,
            facilityId,
            scenarioId,
            name,
            participantName,
            primaryActor,
            workspace,
            status,
            2,
            [
                new("Capture/prepare source facts", primaryActor, "done", "Open source"),
                new("Run validation gates", "System", "current", "Validate"),
                new("Resolve blockers", primaryActor, status == "blocked" ? "blocked" : "pending", "Resolve"),
                new("Review and submit", "Authorized reviewer", "pending", "Review")
            ],
            [
                new("Draft packet", "draft", "available"),
                new("Audit event", "audit", "available"),
                new("Secure message", "message", "draft")
            ],
            ["Required fields and linked evidence are checked", "Submit revalidates version and scope"],
            ["Minimum necessary field access", "Separation of duties for protected actions"],
            "Offline changes are preserved as drafts and submit waits for sync.",
            "AI/voice output remains draft until human review.");

    static DocumentStorageItem Storage(string id, string tenantId, string ownerType, string ownerLabel, string category, string filename, string sensitivity, string storageState, int version, string? blocker) =>
        new(id, tenantId, ownerType, ownerLabel, category, filename, sensitivity, storageState, version, $"b2://{tenantId}/{id}/v{version}", storageState == "legal-hold" ? "Legal hold" : "Configured retention", blocker);

    static AiVoiceJob Ai(string id, string tenantId, string taskType, string sourceRecord, string status, int riskLevel, string outputTitle, string[] provenance, string requiredReview, bool externalProcessing) =>
        new(id, tenantId, taskType, sourceRecord, status, riskLevel, outputTitle, provenance, requiredReview, externalProcessing);

    static Facility NewFacility(string id, string tenantId, string orgId, string code, string name, string type, int capacity) =>
        new(id, tenantId, orgId, code, name, type, capacity, [$"fp-{id}"]);

    static IEnumerable<Participant> GenerateParticipants(IReadOnlyList<Facility> facilities, int count)
    {
        string[] first = ["Aarav", "Aisha", "Amelia", "Benjamin", "Camila", "Daniel", "Elena", "George", "Harper", "Isabella", "Jason", "Leah", "Marcus", "Mia", "Noah", "Olivia", "Priya", "Robert", "Sofia", "Thomas"];
        string[] last = ["Alvarez", "Brooks", "Carter", "Chen", "Foster", "Garcia", "Green", "Hill", "Johnson", "Kim", "Lee", "Martin", "Morris", "Nguyen", "Patel", "Rahman", "Reed", "Shah", "Smith", "Williams"];
        string[] payers = ["Garden State Family Health", "NJ Community Medicaid Demo Plan", "SeniorCare Day Services Contract", "Community Living Waiver Demo", "Private Pay Demo"];
        for (var i = 0; i < count; i++)
        {
            var facility = facilities[i % facilities.Count];
            var name = $"{first[(i * 7) % first.Length]} {last[(i * 11) % last.Length]}";
            yield return new Participant($"person-generated-{i + 1:0000}", facility.TenantId, facility.Id, facility.EnabledProgramIds[0], $"{facility.Code}-{i + 10:0000}", name, 5 + (i * 13) % 82, payers[i % payers.Length], i % 29 == 0 ? "pending" : "active", Severity(i), i % 13 == 0 ? ["Authorization renewal due"] : [], $"{first[(i + 4) % first.Length]} {last[(i + 6) % last.Length]}");
        }
    }

    static List<Operation> GenerateOperations(IReadOnlyList<Facility> facilities, IReadOnlyList<Participant> participants, int count)
    {
        string[] categories = ["intake", "schedule", "route", "medication", "incident", "capa", "billing", "document", "partner", "message", "analytics", "plan", "service", "workforce", "notification", "compliance"];
        string[] states = ["Ready", "Draft", "Blocked", "Review", "Submitted", "Denied", "Available", "Queued"];
        var rows = new List<Operation>();
        for (var i = 0; i < count; i++)
        {
            var facility = facilities[i % facilities.Count];
            var person = participants.First(x => x.TenantId == facility.TenantId);
            var category = categories[i % categories.Length];
            rows.Add(new Operation($"{category}-{i + 1:0000}", facility.TenantId, facility.Id, category, $"{person.LegalName} - {category} {i + 1}", i % 2 == 0 ? "Current user" : "Assigned team", states[i % states.Length], Severity(i + 2), i % 4 == 0 ? "Today" : "Next 7 days", 120 + (i % 19) * 83, i % 5 == 0 ? ["Permission revalidated", "Evidence or signature missing"] : []));
        }
        return rows;
    }

    static string Severity(int i) => i % 17 == 0 ? "critical" : i % 7 == 0 ? "urgent" : i % 5 == 0 ? "important" : "normal";
}
