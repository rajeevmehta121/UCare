# Unified Care Operations Platform
## Seamless Multiple Roles, Scoped Access, and Consolidated Work Requirements

**Purpose:** Ensure that one person can perform several real-world responsibilities through one identity and one coherent experience without weakening security, scope isolation, auditability, or separation of duties.

---

## 1. Core Requirement

A user may simultaneously be an owner, administrator, scheduler, intake coordinator, clinical reviewer, transportation dispatcher, billing reviewer, compliance reviewer, driver, nurse, or another role across different organizations, facilities, and programs within each active tenant membership.

Unrelated tenants remain separate security boundaries. A person who legitimately belongs to more than one tenant shall have one governed tenant membership per tenant and shall explicitly switch tenant context. A prototype-only demo navigator may switch among seeded tenants, but it is not a production role.

The Platform shall make the user feel:

> The system knows all work I am responsible for.

It shall never force the user to:

- Maintain multiple accounts
- Share credentials
- Sign in repeatedly
- Select a pretend identity
- Receive duplicate tasks for the same issue
- Navigate to a separate application for every role
- Lose facility or list context when changing workspaces

---

## 2. Concept Separation

The Platform shall separately model:

### 2.1 Person

The human identity.

### 2.2 Application user

The authenticated account linked to the person.

### 2.3 Tenant membership

The governed account relationship between one application user and one tenant. It records internal, participant, family, or partner account type; invitation/acceptance state; effective dates; suspension/revocation; and default tenant context.

### 2.4 Employment/partner/family relationship

Why the person interacts with the tenant.

### 2.5 Job position/title

HR/business designation such as Program Director or Office Manager.

### 2.6 Security role

A permission bundle such as Transportation Dispatcher or Billing Reviewer.

### 2.7 Workflow responsibility

A current operational assignment such as Intake Approver or Incident Investigator.

### 2.8 Case access grant

Temporary access to one intake, complaint, incident, CAPA, or authorization appeal.

### 2.9 Delegation

Time-bound authority transferred from one user to another.

### 2.10 On-call assignment

Responsibility active during a defined coverage period.

These concepts shall not be collapsed into one `RoleId` or job-title field.

---

## 3. Role Assignment Model

Each assignment shall contain:

```ts
interface TenantMembership {
  userId: string;
  tenantId: string;
  accountType: 'internal' | 'participant' | 'family' | 'partner';
  status: 'invited' | 'active' | 'suspended' | 'expired' | 'revoked';
  effectiveFrom: string;
  effectiveTo?: string;
  defaultOrganizationId?: string;
}

interface UserRoleAssignment {
  tenantMembershipId: string;
  userId: string;
  roleId: string;
  tenantId: string;
  organizationId?: string;
  facilityId?: string;
  facilityProgramId?: string;
  effectiveFrom: string;
  effectiveTo?: string;
  isPrimary: boolean;
  sensitivityScopes: string[];
  assignmentSource: 'template' | 'administrator' | 'delegation' | 'case' | 'integration';
}
```

Rules:

- A role assignment is effective only when its tenant membership is active.
- One user may have several active assignments.
- The same role may be assigned at several scopes.
- Different roles may apply at the same facility/program.
- Expired assignments cease immediately in effective access.
- Deactivation or employment termination revokes active access.
- Role assignment history remains auditable.

---

## 4. Scope Hierarchy

The visible operating hierarchy is deliberately shallow:

```text
Tenant / Company
→ Facility
→ Optional selected program workspace
```

Access may be scoped to:

- Tenant/company
- Organization, for legal/administrative responsibilities
- Facility
- Optional facility program/service line
- Department or shared team
- Specific participant/case
- Assigned route, shift, or service

Organizations do not need to be a navigation parent. A facility role is evaluated against the facility's owning organization automatically. Region/district values are optional grouping tags, not security hierarchy levels unless explicitly used in an access rule.

A broader role at one facility shall not automatically grant the same role at another facility. Tenant scope is the maximum production scope represented by one access decision; access does not implicitly traverse unrelated tenants.

Example:

```text
Maria Lopez
- Facility Administrator: Trenton Adult Day Center
- Intake Coordinator: Trenton + Hamilton facilities
- Transportation Dispatcher: Trenton routes, 6–10 AM
- Compliance Reviewer: All Sunrise facilities
- Billing Viewer: Adult Day programs only
```

---

## 5. Effective Permission Calculation

### 5.1 Inputs

```text
Authenticated user
+ active role assignments
+ current operational context
+ case-specific grants
+ active delegations
+ on-call assignment
+ data-sensitivity restrictions
+ participant/record scope
+ separation-of-duty rules
+ feature entitlements
= effective action decision
```

### 5.2 Output

The evaluator shall return:

```ts
interface AccessDecision {
  allowed: boolean;
  permissionCode: string;
  authoritySources: AuthoritySource[];
  scope: AccessScope;
  restrictions: string[];
  denialReason?: string;
  requiresReauthentication?: boolean;
  requiresIndependentApprover?: boolean;
}
```

### 5.3 Denial explanation

The UI may explain:

> You can review this incident, but final closure requires the Compliance Approver role and cannot be performed by the original reporter.

Do not reveal protected record facts while explaining a denial.

### 5.4 Presentation and enforcement

- Directives/guards use the evaluator to shape navigation and actions.
- Mock/real services use the evaluator again when executing.
- Service authorization is authoritative.
- A hidden button is not a security control.

---

## 6. Permission Composition

### 6.1 Normal composition

Permissions from active assignments combine within their scopes.

Example:

```text
Intake Coordinator
- View referrals
- Edit intake
- Request documents

Billing Reviewer
- View authorization
- Review claim readiness
- Place billing hold
```

The user can perform both responsibilities without a role switch.

### 6.2 Scope intersection

When accessing a record, at least one authority source must cover:

- The record’s tenant, facility, and responsible organization
- The record’s facility/program or case
- The requested action
- The record’s sensitivity category

### 6.3 Toxic combinations

The system shall detect combinations that create unintended authority, such as:

- View sensitive record + export all data
- Create adjustment + approve adjustment
- Manage roles + approve own elevated role
- Record personal-funds transaction + reconcile account

Administrators receive warnings and may be blocked from publishing role combinations depending on policy.

---

## 7. Separation of Duties

Possessing approval permission does not guarantee eligibility to approve a specific transaction.

### 7.1 Required scenarios

- EVV correction requester cannot approve the same correction.
- Serious incident reporter cannot provide final closure approval.
- Claim adjustment creator cannot approve that adjustment.
- Personal-funds transaction creator cannot reconcile it.
- CAPA action owner cannot independently verify effectiveness where policy requires separation.
- User cannot approve their own privilege elevation.

### 7.2 Decision model

```ts
interface SeparationOfDutyEvaluation {
  ruleCode: string;
  applies: boolean;
  blockedUserIds: string[];
  eligibleApproverUserIds: string[];
  reason: string;
}
```

### 7.3 UX

Show the blocked reason and eligible next step. Do not let the user complete a form and discover the issue only after final confirmation.

---

## 8. My Work Consolidation

### 8.1 Unified queue

`My Work` aggregates:

- Tasks
- Approvals
- Exceptions
- Drafts
- Secure messages
- Mentions
- Recommendations
- Calendar obligations

### 8.2 Work-item projection

Every source module creates or updates a shared work-item projection containing:

- User or role assignment
- Context
- Type
- Severity
- Due date
- Status
- Source record
- Primary action
- Routing reasons

### 8.3 Deduplication

If one user is reached because they are Administrator, Dispatcher, and On-Call Manager, create one visible item.

Example:

```text
Route B has no driver
Routing reasons:
- Transportation Dispatcher
- Facility Administrator
- On-Call Manager
```

### 8.4 Grouping

Related work may group:

- Four sessions affected by one authorization
- Fourteen overdue notes by three staff
- Several route delays caused by one vehicle
- Several integration failures from one partner

The group must allow drill-down and must not hide critical individual items.

### 8.5 Priority

Sort by:

1. Critical/urgent safety
2. Time-sensitive service interruption
3. Compliance/filing deadline
4. Revenue impact
5. Routine due date
6. Informational

Customer configuration may adjust within safe limits.

---

## 9. Navigation for Multi-Role Users

### 9.1 No role-switch login

Never display `Act as Administrator`, `Act as Biller`, or separate role sessions as the normal experience.

### 9.2 Workspaces

Users may switch among specialized workspaces:

- My Work
- Daily Operations
- Clinical
- Transportation
- Intake
- Billing
- Compliance
- Administration

This changes navigation and default views, not the user’s identity or valid permission set.

### 9.3 Context preservation

Each workspace stores:

- Last route
- Filters
- Sort
- Selected record
- Scroll anchor
- Columns
- Density
- Date

Switching back restores context.

### 9.4 Contextual action aggregation

A participant record may show all actions the user can perform:

- Update intake
- Review plan
- Adjust schedule
- Review authorization
- Place billing hold
- Contact family

Actions remain grouped and prioritized so the screen does not become a toolbar wall.

### 9.5 Favorites

Users may pin workspaces and contexts. Favorites do not grant access.

---

## 10. Notifications for Multi-Role Users

### 10.1 Recipient expansion

Notification policy expands role recipients to unique user IDs, then deduplicates.

### 10.2 One delivery, many reasons

Store every routing reason while sending one in-app/push/SMS notification per user per issue/channel window.

### 10.3 Consolidated content

Instead of separate scheduler, billing, and director alerts:

```text
Authorization expires July 31
- 4 future sessions affected
- 32 units remain
- Renewal has not started

[Start Renewal] [Review Schedule] [Assign Owner]
```

### 10.4 User preferences

Preferences apply after mandatory policy. A user may receive a daily digest for routine responsibilities while urgent/critical rules bypass quiet hours.

---

## 11. Delegation and Temporary Coverage

### 11.1 Delegation workflow

- Select responsibility/role subset
- Select scope
- Set start/end
- Provide reason
- Approval where required
- Notify receiving user
- Automatically activate/deactivate

### 11.2 Audit

Display:

> Completed by Maria Lopez under delegated authority from James Wilson.

### 11.3 Limitations

- Delegation cannot exceed the delegator’s authority.
- Protected roles may not be delegated.
- Delegation cannot bypass separation-of-duty rules.
- Delegation ends automatically.

### 11.4 Vacancy coverage

A role may be assigned temporarily to a qualified user until a position is filled. Show coverage in My Work and administration.

---

## 12. Case-Specific Access

Examples:

- Incident investigator
- Complaint owner
- Intake reviewer
- Authorization appeal reviewer
- Temporary covering BCBA
- Transportation exception coordinator

Requirements:

- Only related case and minimum related records accessible.
- Access expires with case/assignment.
- User sees the case in My Work.
- Case closure revokes grant.
- Audit records grant source and use.

---

## 13. Multi-Role Mobile Experience

### 13.1 Mobile home

```text
My Work
Urgent
- Route B missing driver
- Incident awaiting review
- Authorization expires tomorrow

Today
- 2 intake reviews
- 4 note approvals
- 1 billing exception
- 3 family messages
```

### 13.2 Mobile workspace switcher

Compact menu:

- My Work
- Adult Day Operations
- Transportation
- Intake
- Billing Review
- Compliance

### 13.3 Minimal action surfaces

Mobile does not display every permission as a visible button. Show the highest-value actions and place secondary actions in an accessible overflow.

### 13.4 Shared device

- Current user prominently visible.
- Fast secure switch.
- Clear local draft ownership.
- Prior user cache cleared/locked.
- No shared account.

---

## 14. Data Visibility and Minimum Necessary

### 14.1 Action-specific data

A user may have broad operational roles but still see only the minimum information required for the current task.

Examples:

- Dispatcher sees transport accommodations, not full clinical history.
- Biller sees evidence/readiness, not unrelated psychotherapy narrative.
- Regional executive sees aggregate incidents and limited drill-down without assigned clinical authority.

### 14.2 Sensitive categories

Support additional restrictions for:

- Abuse/neglect allegations
- Psychotherapy/SUD records if future edition enabled
- Employee investigations
- Legal matters
- Security incidents
- Sealed/restricted documents

### 14.3 Search trimming

Global search returns only authorized records and does not reveal protected names/counts through suggestion or result metadata.

---

## 15. Family and Partner Role Differences

Family and partner access shall not use the same internal employee role-composition model without relationship/contract checks.

### 15.1 Family

Effective access depends on:

- Relationship
- Legal authority
- Participant consent
- Information category
- Program
- Effective dates

### 15.2 Partner

Effective access depends on:

- Partner organization
- Customer relationship/contract
- Assigned transaction
- Partner-side role
- Effective dates
- Minimum necessary data

One partner user may serve several customers but must explicitly switch customer relationship and remain isolated.

---

## 16. Access Caching and Performance

### 16.1 Compiled access profile

Build/calculate an effective profile per user/context/version and cache it.

### 16.2 Invalidation

Invalidate immediately when:

- Role assignment changes
- Employment ends
- User suspended
- Delegation changes
- Case grant changes
- Partner/family relationship changes
- Sensitive restriction applied
- Configuration/permission version changes

### 16.3 Do not cache record lists as permissions

Store scope rules, not every accessible participant ID. Record queries include tenant/scope predicates and case-grant checks.

### 16.4 Offline

Offline device access uses a signed/recorded assignment-scoped snapshot with expiration. Revoked users lose server sync and local data is invalidated at next secure check/expiry.

---

## 17. Audit Requirements

Every protected action stores:

- User identity
- Effective authority source/role
- Organization/facility/program scope
- Delegation/case grant if used
- Requested permission
- Record
- Action and outcome
- Separation-of-duty result
- Device/session/integration
- Timestamp
- Reason where required

Audit presentation should say:

> Maria Lopez approved the intake using Program Administrator authority for Sunrise Trenton Adult Day Center.

---

## 18. Administration UX

### 18.1 User access summary

One screen shows all assignments grouped by organization/facility/program, effective dates, delegations, case grants, and sensitive restrictions.

### 18.2 Effective permission preview

Administrator selects user + context + action to see:

- Allowed/denied
- Authority source
- Restrictions
- SoD conflicts
- Navigation/workspaces user will see

### 18.3 Template role bundles

Most administrators assign predefined role bundles. Advanced field-by-field permission editing is hidden behind expert mode and validated.

### 18.4 Last-admin safeguards

Prevent removing/deactivating the last required administrator for a tenant/organization/facility without a replacement.

### 18.5 Access review

Support periodic entitlement certification:

- Reviewer
- Users/assignments
- Last use
- High-risk combinations
- Confirm/remove/modify
- Attestation

---

## 19. Prototype Personas and Expected Results

### 19.1 Maria Lopez

Expected visible workspaces:

- My Work
- Daily Operations
- Intake
- Transportation
- Billing Review
- Compliance

Not visible:

- ABA Clinical
- Platform Configuration
- Unrestricted medication-order editing

### 19.2 Dr. Maya Patel

Visible:

- My Work
- ABA Clinical
- Scheduling
- Plans
- Supervision
- Authorizations (clinical view)

Not visible:

- Claim submission
- Sunrise/Horizon data

### 19.3 Sarah Nguyen

Visible:

- My Work
- Today’s Sessions
- Assigned Clients
- Notes/Drafts
- Protocol Changes

Not visible:

- Other RBT clients
- Billing amounts
- Employee administration

### 19.4 Luis Ramirez

Visible:

- Assigned route
- Vehicle check
- Stops
- Handoff
- Delay/incident

Not visible:

- Full participant record
- Billing
- Unassigned routes

### 19.5 Angela Reed

Visible:

- BrightPath authorizations
- Claim readiness
- Claims/denials
- Relevant documents/evidence

Restricted clinical narrative clearly filtered.

---

## 20. Required Tests

### 20.1 Permission composition

- User with two roles can perform both actions in same session.
- Scope does not leak to another facility.
- Program-specific role at same building remains restricted.

### 20.2 Task deduplication

- Same issue routed via three roles produces one visible task/notification.
- Routing reasons remain available.

### 20.3 Separation of duties

- Reporter cannot close serious incident.
- Creator cannot approve adjustment.
- User with role permission receives correct denial reason.

### 20.4 Delegation

- Active during window.
- Expires automatically.
- Cannot exceed delegator.
- Audit displays delegated authority.

### 20.5 Case access

- Investigator sees assigned case and needed records.
- Access disappears after closure.

### 20.6 Navigation

- Workspaces aggregate roles.
- Switching preserves context.
- No duplicate menu item.
- Unauthorized route blocked.

### 20.7 Family/partner

- Relationship/contract boundaries work.
- Customer/participant switch clears prior data.

### 20.8 Offline

- Assignment data available offline.
- Role revoked scenario prevents later sync and marks local data inaccessible/transfer required.

---

## 21. Final Acceptance Criteria

The multiple-role implementation is accepted only when:

1. One account can hold many scoped roles.
2. The user never needs to select a pretend identity.
3. `My Work` consolidates responsibilities.
4. Tasks and notifications deduplicate.
5. Specialized workspaces remain available without separate login.
6. Context/filters persist across workspace switching.
7. Record actions reflect all valid roles without clutter.
8. Scope, sensitivity, family, and partner boundaries remain enforced.
9. Separation of duties blocks self-approval.
10. Delegation and case access are time-bound and audited.
11. Mobile experience is coherent.
12. Access decisions are explainable and performant.
