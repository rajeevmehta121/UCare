# Unified Care Operations Platform
## Very Detailed Screens, Navigation, Validation, and Quick-Usability Requirements

**Purpose:** Define every major screen family, route pattern, user navigation behavior, role visibility, validation behavior, quick actions, mobile adaptation, and context-preservation rule for the Angular prototype and later production application.

---

## 1. Screen Design Philosophy

1. The user shall navigate by **work responsibility and current context**, not by technical modules.
2. `My Work` shall be the default landing experience for users with multiple roles.
3. Routine actions shall be available from lists, drawers, and exception queues without unnecessary full-page navigation.
4. Record workspaces shall preserve the list/search context from which they were opened.
5. Industry terminology shall be resolved from the active facility and selected program workspace.
6. Screens shall show only the functionality relevant to the user’s roles, scopes, licensed features, and current context.
7. All meaningful entry screens shall autosave a draft.
8. Mobile shall recompose information rather than shrink desktop tables.
9. Destructive, finalizing, signing, approving, externally transmitting, or access-changing actions shall require explicit confirmation and authorization.
10. Every error shall state what happened, what was preserved, and what the user can do next.

---

## 2. Global Application Shell

### 2.1 Desktop shell

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Product | Context Selector | Search | + Create | Alerts | Help | User   │
├──────────────┬───────────────────────────────────────────────────────────┤
│ Contextual   │ Page header / summary / actions                         │
│ left nav     ├───────────────────────────────────────────────────────────┤
│ collapsible  │ Main content / split panels / drawers                   │
│              │                                                         │
└──────────────┴───────────────────────────────────────────────────────────┘
```

### 2.2 Tablet shell

- Compact top bar.
- Collapsible overlay navigation.
- Split list/detail view where useful.
- Sticky context and primary actions.
- Side drawers become full-height overlays.

### 2.3 Phone shell

- Compact header with context, search, notification, and user access.
- Bottom navigation limited to 3–5 high-frequency destinations for the active workspace.
- All other destinations in a slide-in menu.
- Sticky bottom primary action for active forms/tasks.
- No persistent desktop-style left rail.

### 2.4 Top-bar controls

#### Context selector

Shows the current:

- Ownership/organization when necessary
- Facility, including physical or service-area facility types
- Program
- Workspace

Behavior:

- Users with one valid context see a compact noninteractive label.
- Recent and favorite contexts appear first.
- Search by organization, location, or program.
- Switching context preserves the current route when valid; otherwise it opens the equivalent workspace home.
- Unsynced local drafts are never discarded on switch.

#### Global search

Search categories:

- Participants/clients/individuals
- Family/guardians
- Staff
- Organizations/locations/programs
- Intakes
- Services/sessions
- Authorizations
- Incidents/CAPA
- Transportation/routes
- Claims/invoices
- Partners
- Documents
- Tasks/messages

Search result actions shall include Open, Call/Message, Resume Draft, View Authorization, Open Route, or Assign where permitted.

#### Quick create

The `+ Create` menu is permission- and context-aware. Possible actions:

- New referral/intake
- Add participant
- Schedule service
- Record attendance
- Start session
- Report incident
- Create CAPA
- Add employee
- Add task
- Send secure message
- Create transportation request
- Add partner request
- Upload document

#### Notification indicator

Displays unread count by severity. Selecting it opens a compact panel with Urgent, Tasks, Mentions, and All tabs.

---

## 3. Navigation Model

### 3.1 Workspace groups

Possible workspaces:

- My Work
- Daily Operations
- ABA Clinical
- IDD/HCBS Operations
- Residential Operations
- Home Care
- Intake and Enrollment
- Scheduling and Capacity
- Transportation Dispatch
- Medication
- Billing and Authorizations
- Compliance and Quality
- Workforce
- Family Engagement
- Partner Management
- Reports and Analytics
- Administration
- Platform Operations

Users see only applicable workspaces.

### 3.2 My Work navigation

```text
My Work
├── Overview
├── Tasks
├── Approvals
├── Exceptions
├── Drafts
├── Messages
├── Recommendations
└── Calendar
```

### 3.3 Record navigation

A participant/client record shall normally use no more than 6 top-level tabs. Industry-specific secondary navigation may appear inside a tab.

Example ABA:

```text
Overview | Clinical | Sessions | Authorizations | Billing | Documents
```

Example Adult Day/Memory:

```text
Overview | Daily Care | Health | Plan | Services | Documents
```

Example IDD Residential:

```text
Overview | ISP & Outcomes | Daily Support | Health | Finance | Documents
```

### 3.4 Back navigation

Opening a record from a list shall preserve:

- Filters
- Search
- Sort
- Selected columns
- Density
- Current page/cursor
- Scroll position
- Selected row
- Expanded groups

A `Back to <view name>` control returns to the preserved state.

### 3.5 Deep links

All meaningful records and workflow stages shall have secure deep links. Deep links shall validate the current user’s access when opened and shall never disclose record existence to unauthorized users.

---

## 4. Common Screen Archetypes

### 4.1 Operational list

Contains:

- Compact page header
- Optional summary strip
- One-row filter toolbar
- Dense data grid or mobile record list
- Quick detail drawer
- Bulk actions where safe

### 4.2 Daily command center

Contains:

- Date/facility/program workspace context
- Compact key metrics
- Operational board
- Exception queue
- Quick actions
- Real-time updates where appropriate

### 4.3 Record workspace

Contains:

- Identity/header summary
- Critical alerts
- Primary tabs
- Main record content
- Contextual right panel or activity timeline
- Sticky actions when editing

### 4.4 Data-entry workspace

Contains:

- Progress/section navigation
- Compact responsive form grid
- Inline validation
- Autosave indicator
- Missing-information summary
- Sticky `Save Draft`, `Review`, and `Submit` actions

### 4.5 Configuration editor

Contains:

- Template/source context
- Section navigation
- Guided setting controls
- Effective-value explanation
- Preview panel
- Validate/compare/publish actions

### 4.6 Analytical workspace

Contains:

- Compact filters
- Summary strip
- One primary visualization or comparison
- Supporting detail table
- Drill-down drawer
- Refresh/completeness timestamp

---

## 5. Common Validation and Form Behavior

### 5.1 Validation levels

- **Draft validation:** only structural safety; incomplete required fields allowed.
- **Review validation:** highlights all missing/contradictory information.
- **Submit validation:** enforces required fields, workflow prerequisites, and permissions.
- **Sign/approve validation:** enforces authority, separation of duties, reauthentication, and version.
- **Publish/transmit validation:** enforces external recipient, privacy, final content, and integration readiness.

### 5.2 Field behavior

- Trim ordinary text values while preserving intentionally meaningful whitespace.
- Enforce maximum lengths matching contracts/models.
- Use appropriate mobile keyboards.
- Validate dates in the relevant local time zone.
- Prevent impossible ranges and nonexistent daylight-saving times.
- Normalize phone/email for comparison while preserving display format.
- Validate references server-side/mock-service-side; never trust UI IDs.
- Show errors beside fields and a summary for long forms.
- Keep entered values after errors.

### 5.3 Duplicate prevention

Before creating people, staff, partners, intakes, incidents, requests, or drafts, show likely duplicates with reason. Allow authorized override with explanation.

### 5.4 Async validation

Async checks shall display `Checking…`, success, warning, or error without blocking draft saving. Examples include duplicate person, authorization balance, staff eligibility, partner availability, and document scan status.

### 5.5 Finalization confirmation

Confirmation screens/dialogs shall summarize the effect, not merely ask “Are you sure?” Example:

```text
Submit ABA session note?
- 8 programs documented
- 1 field was AI-assisted and confirmed
- This will mark the note complete and release the billing hold
```

---

## 6. Authentication and Access Screens

### SCR-AUTH-001 — Sign In

**Route:** `/auth/sign-in`  
**Users:** All account types  
**Functions:** SSO/local/provider login options, remembered organization where allowed, MFA continuation.  
**Mobile:** Full support.  
**Validation:** Generic credential errors; never disclose whether an account exists.  
**Quick usability:** Keep only necessary fields; support password manager and passkey/SSO where configured.

### SCR-AUTH-002 — MFA / Reauthentication

Used for login and sensitive actions. Shows reason for reauthentication without exposing sensitive details on lock screen.

### SCR-AUTH-003 — Invitation Acceptance

Supports employees, family users, partner users, and delegates. Validates invitation expiry, relationship, intended organization, and identity. Requires terms/privacy acknowledgment where configured.

### SCR-AUTH-004 — Access Denied / Request Access

Explains which context or authority is missing in plain language without exposing protected data. Provides request-access workflow where enabled and support correlation ID.

### SCR-AUTH-005 — Device and Session Management

Lists active devices/sessions, last activity, trust state, and revocation. Mobile users may register biometric reauthentication.

---

## 7. My Work Screens

### SCR-WORK-001 — My Work Overview

**Route:** `/work`  
**Primary users:** All internal users  
**Purpose:** Consolidated daily work across all roles and permitted contexts.

Sections:

- Urgent/critical
- Due today
- Waiting on others
- Drafts
- Approvals
- Messages
- Recommendations
- Upcoming calendar

Quick actions:

- Open/resolve
- Assign/reassign
- Acknowledge
- Snooze where allowed
- Start related workflow
- Bulk mark informational items read

Validation:

- Never show duplicate work items caused by multiple roles.
- High-risk items cannot be dismissed without reason/permission.
- Action must revalidate permission and record version.

Mobile:

- Default landing page.
- Stacked groups with 5–8 visible items.
- Swipe may expose low-risk actions only.

### SCR-WORK-002 — Task Queue

Filters by role, location, program, due date, severity, assignment, workflow, and status. Supports saved views and bulk assignment for authorized users.

### SCR-WORK-003 — Approvals

Shows what will change if approved. Prevents self-approval where separation-of-duty rules apply.

### SCR-WORK-004 — Exception Queue

Groups by cause and operational impact. Each row/card answers what happened, impact, owner, due date, and resolution action.

### SCR-WORK-005 — My Drafts

Shows source, last saved, sync state, missing requirements, risk, due date, and owner. Actions: Resume, Assign, Abandon, Compare Conflict.

### SCR-WORK-006 — Recommendations

Separates deterministic fact, statistical signal, and AI suggestion. Actions: Accept as Draft Task, Modify, Assign, Snooze, Dismiss, Incorrect.

### SCR-WORK-007 — My Calendar

Aggregates assigned services, reviews, tasks, care conferences, transportation duties, on-call, and deadlines. Supports day/week and mobile agenda views.

---

## 8. Company, Facility, Organization, and Program Screens

### SCR-ORG-001 — Company Overview

**Route:** `/company`  
**Users:** Company owner, executive, authorized company-wide managers  
**Purpose:** Compare facilities and enabled programs without exposing unnecessary legal hierarchy.

Displays:

- Facility census and capacity
- Revenue readiness
- Staffing pressure
- Authorization risk
- Serious incidents
- Transportation performance
- Compliance exceptions
- Organization and facility filters
- Last analytics refresh and data completeness

Quick actions:

- Open facility
- Open urgent issue
- Compare facilities
- Change comparison period
- Save company view

Validation:

- Metrics must use centrally governed definitions.
- Sensitive participant details remain masked unless record access is separately authorized.

### SCR-ORG-002 — Facility Directory

Dense flat list of facilities with optional grouping—not a deep hierarchy tree.

Columns/filters:

- Facility name and code
- Facility type
- Owning organization
- Region/group tags
- Enabled programs
- Capacity/utilization
- Active/inactive status
- Critical operational exceptions

Quick actions:

- Open facility
- Add facility
- Copy facility configuration from template
- Compare selected facilities
- Export permitted directory fields

### SCR-ORG-003 — Organization Administration

Administrative directory of organizations/legal entities used for ownership, billing, licensing, contracts, and historical responsibility. This screen is not part of normal operational navigation.

Tabs:

- Organization profile
- Facilities
- Licenses and provider identifiers
- Payers and contracts
- Accounting mappings
- Policies/documents
- Users with organization-wide scope

Validation:

- Organization cannot be deactivated while active facilities remain assigned unless a successor organization and effective date are supplied.
- A facility belongs to exactly one organization for a given effective period.

### SCR-ORG-004 — Facility Workspace

The primary facility administration and operational workspace.

Header shows:

- Facility name and type
- Owning organization
- Address/service area
- Operating status
- Active program workspace
- Critical exceptions

Tabs:

- Overview
- Programs & Services
- Hours & Capacity
- Rooms/Resources or Service Area
- Staff & Access
- Transportation/Medication capabilities
- Licenses & Payers
- Configuration
- Documents

Quick actions:

- Switch active program workspace
- Add or disable approved program
- Update hours/capacity
- Assign shared staff/resource
- Preview as role/device
- Open effective configuration inspector

### SCR-ORG-005 — Facility Setup

Form sections:

- Facility identity and code
- Facility type
- Owning organization
- Physical address or service-area definition
- Time zone and operating hours
- Capacity and resources
- Enabled programs/service lines
- Provider/billing identifiers
- Transportation and medication capability
- Customization template assignment
- Region/group tags

Validation:

- Facility code must be unique within the tenant/company.
- Owning organization is required and must be active.
- Capacity cannot be negative.
- Physical address is required for building-based facility types.
- Geographic service-area definition is required for home/community facility types.
- Enabled programs must be supported by the selected facility template/type.
- Facility cannot be deactivated while active enrollment, service, route, medication, or billing dependencies remain without a transition plan.

### SCR-ORG-006 — Facility Programs and Services

Configures the care programs and service lines enabled within a facility.

Displays:

- Program name/type
- Industry edition
- Service definitions
- Capability packs
- Staffing requirements
- Billing/provider overrides
- Capacity/hours override
- Enrollment status
- Template/version source

Normal users see programs as workspaces inside the facility, not as another hierarchy level.

Validation:

- At least one primary operating program is required for an active care facility.
- Incompatible program/capability combinations are blocked.
- Disabling a program requires resolution or transfer of active enrollments and future services.

### SCR-ORG-007 — Context and Favorites Manager

Allows users to pin preferred facilities, program workspaces, and role workspaces. It does not grant access.

The compact selector shall normally show:

```text
Company · Facility · Workspace
```

Organization is displayed only when legally/administratively relevant.

---

## 9. Person, Participant, and Relationship Screens

### SCR-PER-001 — Participant/Client/Individual List

**Route:** `/people/participants`  
**Archetype:** Operational list  
**Columns:** Name/photo, ID, program/location, payer, next service, authorization risk, open alerts, status, primary family contact.  
**Quick detail:** Overview, upcoming schedule, key alerts, actions.  
**Quick actions:** Message, Schedule, Open Intake, Record Attendance, Report Incident, Upload Document.

Mobile:

- Two/three-line cards.
- Search by name/ID/phone.
- Industry term changes by context.

### SCR-PER-002 — Participant Record Workspace

Header:

- Name/preferred name/photo
- Active enrollment/context
- Critical safety/communication indicators
- Care-team and family shortcuts
- Current status

Industry-specific tabs are loaded from the edition.

Common quick actions:

- Start secure message
- Add task
- Schedule service
- Upload document
- View family access
- Report incident
- Switch enrollment context

Validation:

- Restricted program data cannot be silently combined.
- Context switch must show active enrollment/program clearly.

### SCR-PER-003 — Create/Edit Person

Supports staged entry and duplicate search before final creation. Draft can be saved with minimal identity.

Validation:

- At least one usable identity attribute before submission.
- Date of birth cannot be future.
- External identifier uniqueness by source.
- Explain possible duplicates rather than blocking draft.

### SCR-PER-004 — Relationship and Authority Manager

Shows family/guardian/representative relationships, effective dates, documents, permitted information categories, signing/payment/pickup authority, and portal status.

Quick actions:

- Invite portal user
- Suspend access
- Add temporary authority
- Upload court/guardianship document
- Review access history

Validation:

- Relationship alone does not imply clinical access.
- Expired relationship cannot receive new access.
- Conflicting authority requires review.

### SCR-PER-005 — Duplicate Review and Merge

Side-by-side field comparison, related enrollments, documents, identifiers, and proposed survivor. Merge requires elevated permission and reason. Unmerge route is available where safe.

### SCR-PER-006 — Participant Timeline

Chronological events with filters for service, plan, authorization, incident, transportation, medication, communication, document, and billing. Loads incrementally.

---

## 10. Referral, Intake, Waitlist, and Enrollment Screens

### SCR-INT-001 — Intake Pipeline

**Route:** `/intake`  
**View:** Stage-based compact board or dense table; user may switch.  
**Stages:** Template-specific.  
**Filters:** Program, location, payer, stage, owner, age, missing items, urgency.

Quick actions:

- Create referral
- Assign owner
- Request information
- Schedule assessment
- Move stage
- Place on waitlist
- Close

Validation:

- Stage transition checks template completion criteria.
- Moving backward requires reason when configured.
- Bulk stage change not allowed for clinically reviewed decisions.

### SCR-INT-002 — New Referral / Intake Wizard

Sections dynamically defined by industry template:

- Person and contacts
- Requested service/program
- Referral source
- Payer/coverage
- Clinical/support screening
- Transportation/medication
- Documents/consents
- Review

Usability:

- Autosave after each meaningful entry.
- Scan/upload from phone.
- Reuse existing person/relationships.
- Show only applicable sections.
- Allow resume link for family completion.

### SCR-INT-003 — Intake Case Workspace

Tabs:

- Overview
- Forms & Assessments
- Documents
- Tasks & Workflow
- Communications
- Eligibility/Decision
- History

Header shows stage, owner, due date, missing items, and recommended next action.

### SCR-INT-004 — Document Checklist

Rows show requirement, status, source, received date, review status, expiry, and action. Supports partner/family requests.

### SCR-INT-005 — Eligibility and Decision

Displays facts, deterministic validations, reviewer notes, approval chain, and decision. AI summary may assist but is labeled. Decision requires explicit authority and reason.

### SCR-INT-006 — Waitlist Manager

Table and capacity side panel. Shows priority factors, requested schedule, payer readiness, contact attempts, and likely opening. Manual priority override requires reason and audit.

### SCR-INT-007 — Enrollment Creation/Activation

Creates program enrollment from approved intake. Previews resulting program, payer, plan tasks, transportation assessment, family invitation, and first-service requirements.

### SCR-INT-008 — Transfer and Discharge

Supports transfer between programs/locations, discharge reasons, final documentation, family notification, document retention, billing closure, and future reactivation. Does not duplicate the person record.

---

## 11. Assessment and Plan Screens

### SCR-PLAN-001 — Assessment Library

Lists assessment templates by industry, owner, version, status, applicability, and licensing category. Customer users see only allowed templates.

### SCR-PLAN-002 — Assessment Workspace

Progress sections, autosave, score summary, missing fields, evidence, reviewer, and source template. On mobile, one logical section per screen with persistent progress.

Validation:

- Calculation version fixed by template version.
- Required questions enforced at submit, not draft.
- Licensed content cannot be copied/exported outside allowed behavior.

### SCR-PLAN-003 — Plan List

Shows effective plan, review due, signatures, approval status, active goals, and alerts.

### SCR-PLAN-004 — Plan Editor

Sections:

- Summary/assessment basis
- Strengths/preferences
- Risks
- Goals/objectives/targets
- Interventions/supports
- Services/frequency
- Team and responsibilities
- Signatures/participants
- Review schedule

Usability:

- Split list/detail for goals.
- Reusable approved goal/intervention library.
- Copy prior plan into a new draft with provenance.
- Highlight changed sections.

### SCR-PLAN-005 — Plan Review and Signature

Side-by-side changes from current plan. Shows required signers and missing participants. Signature requires identity verification and explicit attestation.

### SCR-PLAN-006 — Goal/Program Detail

Industry-specific editor for ABA programs/targets, adult-day goals, IDD outcomes, or home-care tasks.

### SCR-PLAN-007 — Plan Compliance Queue

Shows due/overdue reviews, missing signatures, expired plans, services without plan linkage, and recommended actions.

---

## 12. Service Catalog Screens

### SCR-SVC-001 — Service Catalog

Dense list grouped by edition/program. Columns: service, unit, settings, documentation, authorization, qualifications, billing mapping, status/effective dates.

### SCR-SVC-002 — Service Definition Editor

Customer may configure approved parameters but cannot change protected semantic meaning. Shows inherited values and source template.

Validation:

- Unit and calculation method must be compatible.
- Effective-date overlap is not allowed for conflicting versions.
- Billing mapping changes require impact preview.
- Cannot remove requirements that are template-protected.

### SCR-SVC-003 — Service Package Composer

Select approved services and capability packs for a facility program. Displays dependencies and incompatibilities.

---

## 13. Scheduling and Capacity Screens

### SCR-SCH-001 — Daily Schedule

Dense timeline/list by participant, staff, room, or program. Includes status, authorization, credential warnings, transportation, note status, and quick detail.

Quick actions:

- Add service
- Reassign staff
- Cancel/reschedule
- Record attendance
- Open note
- Notify family
- Find replacement

### SCR-SCH-002 — Weekly Scheduler

Desktop/tablet optimized grid with staff/participant/resource lanes. Mobile provides agenda and exception view rather than full grid.

Validation before placement:

- Availability
- Overlap
- Credential
- Payer enrollment
- Authorization
- Place of service
- Travel
- Supervision
- Room/resource
- Overtime
- Ratio

Warnings shall explain which rule failed.

### SCR-SCH-003 — Uncovered Services Queue

Ranks replacement candidates and explains qualification, continuity, location, overtime, and travel. Assignment action revalidates conditions.

### SCR-SCH-004 — Capacity Planner

Shows authorized demand, staff capacity, waitlist, room/vehicle capacity, planned admissions/discharges, and forecast gaps.

### SCR-SCH-005 — Availability Manager

Employee recurring availability, exceptions, preferred locations, travel base, on-call, and time-off integration.

### SCR-SCH-006 — Group Activity Scheduler

Creates group activity/session with capacity, staff ratio, room, participants, transportation dependencies, and attendance roster.

---

## 14. Service Delivery, Attendance, and Documentation Screens

### SCR-DEL-001 — Service Delivery Workspace

Header: participant, service, scheduled time, staff, location, authorization, sync state.  
Sections: attendance/EVV, goals/data, note, incidents/exceptions, signatures, readiness.

### SCR-DEL-002 — Start/End Service

Mobile-first. Shows minimum necessary participant alerts, authorized service, location, planned duration, and offline state. Prevents wrong person/service through confirmation and optional QR/barcode.

### SCR-DEL-003 — Attendance Board

Adult day/IDD facility view with expected, transported, arrived, present, left, absent, and pickup state. Inline status changes and reason capture.

### SCR-DEL-004 — EVV Exception Review

Displays original evidence, correction request, reason, supporting data, approval, aggregator state, and claim impact. Self-approval rules enforced.

### SCR-DEL-005 — Note Editor

Autosave, source/provenance, structured sections, plan linkage, voice dictation, AI draft, missing-information checks, and submit/sign.

### SCR-DEL-006 — Note Review Queue

Reviewer sees note, source data, service times, AI/user changes, plan linkage, duplication warnings, and approval/return actions.

### SCR-DEL-007 — Claim Readiness Detail

Shows all prerequisites and blockers with direct resolution actions. Facts are deterministic; AI explanation is separately labeled.

### SCR-DEL-008 — Shift Handoff

Residential/mobile view summarizing changes, medication, incidents, incomplete tasks, appointments, and monitoring needs. Supports acknowledgment by next shift.

---

## 15. ABA Clinical Screens

### SCR-ABA-001 — ABA Clinical Dashboard

Shows today’s clients/sessions, uncovered sessions, notes pending, treatment plans due, protocol changes, supervision deficits, authorization risk, and clinical trends requiring review.

### SCR-ABA-002 — Client Clinical Workspace

Secondary navigation:

- Treatment Plan
- Programs & Targets
- Data & Graphs
- Assessments
- Parent Training
- Supervision
- Protocol History

### SCR-ABA-003 — Program and Target Library

Dense hierarchy with program status, target count, mastery, phase, last data, and assigned staff. Supports bulk archival only with safeguards.

### SCR-ABA-004 — Program/Target Editor

Fields include operational definition, objective, measurement type, baseline, prompt hierarchy, mastery criteria, generalization, maintenance, reinforcement, instructions, and effective dates.

Validation:

- Measurement type determines required data settings.
- Mastery rule must be calculable.
- Effective-date overlap requires versioning.
- Active session targets cannot be silently deleted.

### SCR-ABA-005 — Session Data Collection

Mobile/tablet optimized. Shows only approved current targets, large touch controls, rapid data entry, session timer, protocol changes, client alerts, and offline status.

### SCR-ABA-006 — Graph and Clinical Review

Individual graph with phase changes, annotations, trend, data sufficiency, and related protocol history. Multiple-graph comparative mode may be desktop-preferred.

### SCR-ABA-007 — Protocol Modification

Creates a draft change with rationale, changed fields, effective date, approver, impacted staff, acknowledgment requirement, and active-session effect.

### SCR-ABA-008 — Supervision Dashboard

Shows RBT/trainee/client-specific requirements, completed hours, gaps, upcoming opportunities, and nonbillable/billable classification.

### SCR-ABA-009 — Parent Training Workspace

Schedule, goals, content, attendance, note, family materials, signatures, and authorization usage.

---

## 16. Adult Day and Memory Support Screens

### SCR-ADC-001 — Daily Operations Command Center

One screen shows expected participants, routes, arrivals, medication due, meals/dietary exceptions, activities, staffing ratios, early departures, pickup, and open incidents.

### SCR-ADC-002 — Check-In / Check-Out

Fast participant search/scan, transport/family source, arrival condition, belongings, exceptions, authorized pickup, signature/PIN, and departure transportation.

### SCR-ADC-003 — Activity Board

Schedule and live rosters by time/room. Staff can mark participation, assistance, refusal, goal linkage, and notes in batch with individual overrides.

### SCR-ADC-004 — Meal and Hydration Board

Shows meal assignment, dietary restrictions, allergies, substitutions, intake, hydration, refusals, and follow-up flags.

### SCR-MEM-001 — Memory Support Overview

Shows change-from-baseline alerts, wandering/fall risk, intake/hydration, behavior changes, sleep/toileting observations, family concerns, and care-plan reviews.

### SCR-MEM-002 — Baseline and Observation Workspace

Structured observation entry with source, context, severity, baseline comparison, follow-up, and family/provider notification. AI may cluster trends but not diagnose.

### SCR-MEM-003 — Life Story and Preferences

Family/staff editable draft sections for routines, interests, communication, triggers, calming strategies, cultural preferences, and personal history, with review before clinical use.

### SCR-MEM-004 — Care Conference Workspace

Agenda, participants, recent changes, open concerns, plan changes, decisions, tasks, signatures, and family-visible summary.

---

## 17. IDD/HCBS and Residential Screens

### SCR-IDD-001 — IDD Program Dashboard

Shows attendance, goal/outcome documentation, community activities, staffing coverage, authorization risk, incidents, medication exceptions, and family/guardian tasks.

### SCR-IDD-002 — Outcome and ISP Workspace

Person-centered outcomes, support strategies, responsible staff, evidence, progress, reviews, and participant/guardian participation.

### SCR-IDD-003 — Community Service Mobile Workspace

Today’s participant, planned activity, goals, safety instructions, start/stop, observations, photos where allowed, mileage, and offline note.

### SCR-RES-001 — Residential House Dashboard

Current residents, staff on shift, medication pass, appointments, tasks, incidents, visitors, vehicle status, personal-funds actions, and handoff.

### SCR-RES-002 — Shift Assignment

Staff/resident responsibility matrix, ratio, competencies, medication authority, and coverage gaps.

### SCR-RES-003 — Personal Funds Ledger

Balance, transactions, receipts, approvals, reconciliation, exceptions, and separation-of-duty status.

### SCR-RES-004 — Household Expense and Advance

Shared expenses, staff advance, participant allocation, receipt, approval, accounting export status.

### SCR-RES-005 — Visitor and Outing Manager

Visits, permissions, transport, medications/items, departure/return, guardian restrictions, and incident link.

---

## 18. Home Care Screens

### SCR-HC-001 — Home Care Operations Dashboard

Today’s visits, late/missed visits, caregiver callouts, EVV exceptions, authorization risk, open notes, travel, and family messages.

### SCR-HC-002 — Visit Agenda

Caregiver mobile list with next visit, address/navigation, minimum necessary instructions, tasks, clock actions, and offline status.

### SCR-HC-003 — Care Task Checklist

ADL/IADL and care-plan tasks with completed, refused, not applicable, exception, narrative, and escalation.

### SCR-HC-004 — Missed/Late Visit Exception

Reason, attempted contacts, participant safety check, replacement, family notification, authorization/payroll implications, and resolution.

### SCR-HC-005 — Mileage and Travel Review

Employee entries, calculated/entered mileage, route context, approval, exception, and payroll export.

---

## 19. Transportation Screens

### SCR-TRN-001 — Dispatch Board

**Route:** `/transport/dispatch`  
**Desktop/tablet:** Dense route rows with driver, aide, vehicle, passengers, capacity, departure, ETA, status, and alerts.  
**Real time:** Scoped updates only.

Quick actions:

- Assign/replace driver
- Assign vehicle/aide
- Reorder stops
- Move passenger
- Notify family/program
- Record cancellation
- Start incident

Validation:

- Credential and vehicle eligibility
- Capacity and wheelchair configuration
- Schedule overlap
- Required aide
- ride-time constraints
- participant restrictions

### SCR-TRN-002 — Route Template Editor

Recurring days, depot, stop logic, default driver/vehicle optional, pickup windows, program arrival, return route, and template version.

### SCR-TRN-003 — Route Run Workspace

Actual date-specific run, stop sequence, assignments, live statuses, messages, evidence, and exceptions. Changes never modify the recurring template unless explicitly applied.

### SCR-TRN-004 — Driver Mobile Route

Current/next stop, navigation, participant photo/name, essential accommodations, arrival, boarded, no-show, delay, and handoff.

Safety behavior:

- Editing commands disabled while moving where device motion/route mode indicates risk.
- Read-aloud/navigation allowed according to policy.
- Sensitive details hidden on lock screen.

### SCR-TRN-005 — Pickup/Drop-Off Handoff

Receiver identity, authorization, PIN/signature, timestamp, GPS, condition, failed handoff, alternate action, and escalation.

### SCR-TRN-006 — Vehicle List and Workspace

Vehicle configuration, status, documents, inspections, maintenance, assignments, odometer, and incidents.

### SCR-TRN-007 — Driver/Aide Qualification

Qualifications, expirations, eligible vehicles/programs, restrictions, and upcoming assignments affected.

### SCR-TRN-008 — Transportation Authorization and Billing

Trip authorization, units/trips/miles, eligible destination/settings, usage, billing status, and vendor cost.

### SCR-TRN-009 — Transportation Performance

On-time performance, no-shows, ride duration, handoff exceptions, vehicle downtime, vendor SLA, and route drill-down.

---

## 20. Medication and Pharmacy Screens

### SCR-MED-001 — Medication Dashboard

Medication passes due, refusals/omissions, late items, missing orders, pharmacy issues, inventory/count exceptions, and nurse review.

### SCR-MED-002 — Medication Profile

Current/history, order source, pharmacy, schedule, allergies, documents, and participant-specific alerts.

### SCR-MED-003 — Medication Pass

Tablet/mobile-friendly, one participant at a time, strong identity confirmation, barcode option, scheduled medications, reasoned exceptions, note, and explicit completion.

Validation:

- Current effective order
- Authorized administrator
- Scheduled window
- Dose/route confirmation
- Duplicate administration
- Required PRN reason/effectiveness

### SCR-MED-004 — Medication Order/Change Workspace

Draft order/request, prescriber, effective dates, documents, pharmacy transmission status, reconciliation, and approval. The Platform does not permit unauthorized prescribing.

### SCR-MED-005 — Pharmacy Requests

Queue of new order, refill, clarification, delivery, unavailable medication, prior authorization, and discrepancy.

### SCR-MED-006 — Pharmacy Delivery Reconciliation

Verify participant, medication, strength, quantity, packaging, expiration, order, condition, and controlled count.

### SCR-MED-007 — Controlled Count / Inventory

Opening/closing count, administrations, receipts, waste/return, discrepancies, witness, and incident action.

---

## 21. Workforce and Credential Screens

### SCR-WF-001 — Staff Directory

Dense list with roles, home/eligible locations, availability, credential state, workload, current assignments, and status.

### SCR-WF-002 — Employee Workspace

Tabs:

- Overview
- Assignments & Roles
- Availability
- Credentials & Training
- Schedule/Time
- Supervision
- Performance/Actions
- Documents

### SCR-WF-003 — Multi-Role Assignment Editor

Assign role bundle, scope, dates, primary designation, sensitivity, and optional schedule. Preview effective workspaces and access before publish.

Validation:

- Toxic combinations/SoD warning.
- Cannot remove last required administrator without replacement.
- Scope must be within administrator authority.
- Expired employment cannot receive active roles.

### SCR-WF-004 — Credential Matrix

Rows employees; columns requirements. Filters by program, service, payer, location, expiry. Quick actions: request renewal, verify, block assignment, approve exception.

### SCR-WF-005 — Credential Detail

Document, issuer, verification, effective/expiry, applicable scope, status, affected schedules, reminders, and history.

### SCR-WF-006 — Availability and Time-Off

Recurring schedule, exceptions, preferred locations, travel radius/base, on-call, leave, and integration status.

### SCR-WF-007 — Time Review and Payroll Export

Compare scheduled, clocked, EVV, documented, billable, travel, and payroll time. Resolve exceptions before approval/export.

### SCR-WF-008 — Delegation and Coverage

Create time-bound delegation, select responsibilities/scope, approver, reason, and backup. Shows active delegations and expiring coverage.

---

## 22. Family, Participant, and Guardian Screens

### SCR-FAM-001 — Family/Participant Home

Mobile-first dashboard:

- Today’s schedule
- Transportation status
- Upcoming appointments
- Forms/signatures due
- Approved updates
- Messages
- Balance/payment
- Care-team contacts

### SCR-FAM-002 — Dependent/Participant Switcher

Allows one user to manage multiple authorized people. Each switch clearly displays relationship and allowed access. No data from one dependent remains visible after switching.

### SCR-FAM-003 — Schedule and Attendance

Calendar/list, confirm, cancel, request reschedule, family transport, and reason. Changes may enter staff review rather than directly altering protected schedules.

### SCR-FAM-004 — Transportation Tracking

Shows privacy-safe dispatched/ETA/boarded/arrived/return/delay states, authorized pickup settings, and contact actions.

### SCR-FAM-005 — Forms, Consents, and Signatures

Shows due date, explanation, status, draft, required signer authority, and signed copy. Signature requires explicit attestation.

### SCR-FAM-006 — Approved Progress/Care Updates

Industry-specific approved summaries. Raw internal notes, trial data, and investigation content are not shown unless explicitly authorized.

### SCR-FAM-007 — Family Secure Messages

Thread list and context-linked messages. New message categories guide routing: scheduling, transportation, clinical question, billing, document, complaint, other.

### SCR-FAM-008 — Billing and Payments

Statements, payer activity explanation, participant responsibility, payment methods, receipts, and financial guarantor scope.

### SCR-FAM-009 — Access and Sharing

Displays the current user’s authority, expiration, permitted categories, devices/sessions, notification preferences, and request-change process.

### SCR-FAM-010 — Complaint/Feedback Submission

Autosaved draft, category, urgency, details, attachment, preferred contact, submission, tracking, and escalation. Emergency messages are redirected to appropriate emergency guidance.

---

## 23. Notifications and Communication Screens

### SCR-NOT-001 — Notification Center

Tabs: All, Urgent, Tasks, Mentions, System.  
Filters: severity, context, date, status.  
Actions: open, acknowledge, assign, snooze, resolve, mark read.

### SCR-NOT-002 — Notification Preferences

User preferences by category/channel/quiet hours/digest. Mandatory safety/compliance settings are visible but locked.

### SCR-NOT-003 — On-Call Schedule

Primary/backup rotation, effective dates, coverage, escalation chain, and gaps.

### SCR-COM-001 — Secure Inbox

Context-aware list with participant/transaction, external/internal indicator, unread, severity, and response due.

### SCR-COM-002 — Secure Thread

Messages, delivery/read/acknowledgment, attachments, participants, context record, and approved actions. Pagination for long threads.

### SCR-COM-003 — Compose Message

Select context first, then recipients filtered by authority. AI/voice may draft. Privacy preview shows what will appear in push/email versus secure content.

Validation:

- Recipient currently authorized.
- Sender permitted for message category.
- Sensitive attachment available/scanned.
- No external send until draft explicitly sent.

### SCR-COM-004 — Message Delivery and Disclosure Audit

Authorized users see recipient, delivery, open, acknowledgment, download, channel, and access reason.

### SCR-COM-005 — External Reminder Template/Sequence

Guided editor for appointment/transport/form/billing sequences. Preview by SMS, push, email, and portal. Supports language and quiet-hour rules.

---

## 24. External Partner and Supplier Screens

### SCR-PRT-001 — Partner Directory

Lists partner type, contract status, facilities/service areas, integration, credentials, SLA, incidents, and active requests.

### SCR-PRT-002 — Partner Workspace

Tabs:

- Overview
- Relationships/Contracts
- Services & Assignments
- Users & Access
- Credentials/Documents
- Messages
- Invoices
- Incidents/CAPA
- Performance
- Integrations

### SCR-PRT-003 — Partner Relationship Setup

Select customer organization, programs/locations, services, contract dates, rates, SLA, data-sharing, access model, and integration method.

### SCR-PRT-004 — Partner User Administration

Partner administrator manages own users within care-organization-defined limits. Cannot grant additional customers, programs, or data categories.

### SCR-PRT-005 — Service Request/Assignment

Create/offer/accept/reject/clarify/assign/complete. Data displayed is transaction-scoped and minimum necessary.

### SCR-PRT-006 — Partner Portal Home

Metrics: New Requests, Awaiting Acceptance, In Progress, Clarifications, Expiring Documents, Invoice Exceptions. Fully mobile-compatible.

### SCR-PRT-007 — Partner Assignment Detail

Context changes by partner type: trip, medication request, staffing assignment, equipment delivery, meal order, lab request.

### SCR-PRT-008 — Partner Invoice Reconciliation

Matches invoice line to completed service/contract rate/evidence. Exceptions can be assigned and communicated securely.

### SCR-PRT-009 — Partner Performance/SLA

On-time/accuracy/fill/turnaround, complaints, incidents, CAPA, document compliance, and integration failures.

### SCR-PRT-010 — Partner Integration Monitor

Transaction states, last success, failed/retry, payload version, reconciliation, and manual fallback. Technical payload details limited to authorized integration admins.

---

## 25. Incident, Complaint, CAP, and CAPA Screens

### SCR-INC-001 — Incident Quick Report

Mobile-first first step:

- Person(s) involved
- What happened
- Date/time/location
- Immediate safety action
- Emergency assistance
- Reporter

Draft autosaves immediately. Additional detailed sections appear after initial capture.

### SCR-INC-002 — Incident Workspace

Header: severity, preliminary/final status, owner, deadlines, affected people/locations, reportability state.  
Tabs: Summary, Immediate Response, Investigation, Notifications, Evidence, Findings, CAPA, Regulatory, History.

### SCR-INC-003 — Incident Triage

Guided severity, injury, medical response, missing person, abuse/neglect, transportation, medication, family notification, external agency, and assignment. AI may suggest classification but user confirms.

### SCR-INC-004 — Investigation Workspace

Timeline, interviews, witnesses, evidence, contributing factors, findings, root cause, and review. Supports section ownership and collaboration.

### SCR-INC-005 — Reportability Review

Shows configured rules/suggestions, facts, missing information, deadlines, reviewer, decision, and reason. Customer-defined compliance rules control behavior.

### SCR-CMP-001 — Complaint and Grievance Workspace

Source, participant/family/employee/partner, category, acknowledgment, investigation, response, appeal, and CAPA link.

### SCR-CAPA-001 — CAPA List

Filters by source, scope, severity, owner, due, effectiveness, recurrence, and status.

### SCR-CAPA-002 — CAPA Workspace

Sections:

- Finding/problem statement
- Scope/risk
- Immediate containment
- Root cause
- Corrective actions
- Preventive actions
- Evidence
- Approvals
- Effectiveness
- Recurrence monitoring

### SCR-CAPA-003 — Root Cause Builder

Guided Five Whys, fishbone, timeline, barriers, and contributing factors. No free-form-only approach.

### SCR-CAPA-004 — Action Grid

Dense grid of action, owner, due, dependency, evidence, reviewer, and status. Completion does not close CAPA.

### SCR-CAPA-005 — Effectiveness Review

Displays original issue, completed actions/evidence, monitoring metric, repeat events, and decision.

---

## 26. Compliance and Quality Screens

### SCR-COMP-001 — Compliance Dashboard

Shows open/high-risk exceptions, expiring credentials, overdue notes/plans, incident deadlines, CAPA, policy acknowledgments, access review, and evidence gaps.

### SCR-COMP-002 — Compliance Profile Setup

Guided questionnaire by facility type, services, location, payer, transportation, medication, and population. Generates suggested rules for customer review.

### SCR-COMP-003 — Compliance Requirement Registry

Columns: requirement, authority/source, applicability, effective dates, control, evidence, status, customer decision, owner, review date.

### SCR-COMP-004 — Rule Review and Attestation

Shows source/rationale, assumptions, vendor suggestion, customer modification, effect, impacted workflows, and attestation.

### SCR-COMP-005 — Compliance Calendar

Licenses, credentials, inspections, plan reviews, policies, payer revalidation, submissions, security tests, and CAPA reviews.

### SCR-COMP-006 — Evidence Packet Builder

Select participant/service/employee/incident/partner and generate linked evidence. Missing elements are shown before generation.

### SCR-COMP-007 — Internal Audit

Audit plan, sample, checklist, findings, evidence, actions, and CAPA generation.

### SCR-COMP-008 — Survey/Finding Response

Citation/finding, due date, plan of correction, evidence, submission, response, follow-up survey, and closure.

### SCR-COMP-009 — Risk Register

Risk, category, likelihood/impact, controls, owner, review, incidents/findings, and mitigation.

---

## 27. Authorization, Billing, and Revenue Cycle Screens

### SCR-BIL-001 — Authorization Dashboard

Shows expiring/exhausting, renewal status, future services affected, underutilization, payer, owner, and estimated revenue impact.

### SCR-BIL-002 — Authorization Workspace

Service codes, dates, units, settings, provider restrictions, documents, ledger, schedule impact, renewal workflow, and communications.

Validation:

- Effective-date and unit consistency.
- Payer/service compatibility.
- No negative approved units.
- Changes affecting delivered services require audited correction.

### SCR-BIL-003 — Authorization Renewal Workflow

Checklist, reassessment, supporting notes, summary draft, payer submission, follow-up, new authorization, and schedule update.

### SCR-BIL-004 — Claim Readiness Queue

Rows by service/participant/payer with blockers, value, filing deadline, owner, and direct action.

### SCR-BIL-005 — Claim Batch Builder

Select ready services, validate, preview totals, queue generation, and view completion/errors. Large batches run asynchronously.

### SCR-BIL-006 — Claims Worklist

Status, payer, amount, age, acknowledgment, rejection, denial, payment, and next action.

### SCR-BIL-007 — Claim Detail

Service evidence chain, coding, submission history, payer responses, payments, adjustments, and communications.

### SCR-BIL-008 — Denial/Appeal Workspace

Denial category, reason, filing deadline, evidence, owner, draft appeal, submission, response, and outcome.

### SCR-BIL-009 — Participant/Private-Pay Billing

Statements, charges, insurance payments, adjustments, balance, guarantor, payment plan, payments, and explanations.

### SCR-BIL-010 — Vendor Expense Reconciliation

Transport/pharmacy/staffing/equipment/meal service evidence matched to contract and invoice, then approved for accounting export.

---

## 28. Document and Knowledge Screens

### SCR-DOC-001 — Document Center

Filters by category, owner, participant, employee, partner, program, sensitivity, status, expiry, and retention. Lists metadata from database, not B2 listing.

### SCR-DOC-002 — Upload/Scan

Phone camera/file upload, category, owner/context, sensitivity, effective/expiry, and draft. Shows local, uploading, scanning, available, rejected.

### SCR-DOC-003 — Document Viewer

Authorized preview, metadata, version, source, related records, download/print permissions, acknowledgment, and audit.

### SCR-DOC-004 — Version and Retention

Version history, change summary, legal hold, retention, deletion request, and purge status.

### SCR-KB-001 — Knowledge Center

Browse/search approved policies, procedures, payer manuals, training, product help, and emergency plans by scope and effective date.

### SCR-KB-002 — Knowledge Document Editor/Publisher

Draft, classify, assign metadata, review, approve, publish, supersede, acknowledgment, and related workflow/rules.

### SCR-KB-003 — Policy Acknowledgment

Assigned policy, change summary, due date, content, questions if configured, and attestation.

### SCR-KB-004 — Optional RAG Assistant

Only when licensed. Shows answer, citations/source versions, authority type, limitations, and open-source actions. Never replaces ordinary search.

---

## 29. AI, Voice, and Analytics Screens

### SCR-AI-001 — AI Draft Review Panel

Shows source data, generated content, populated fields, confidence/uncertainty, missing information, and differences after user edits.

### SCR-AI-002 — Voice Command Confirmation

Displays transcript, interpreted intent, target record, proposed changes, and risk-appropriate Confirm/Edit/Cancel.

### SCR-AI-003 — AI Usage and Privacy

For administrators: enabled use cases, model/provider, data tier, local/external processing, cost, usage, failures, and audit.

### SCR-ANA-001 — Morning Brief

Role-specific brief with Facts, Impact, Statistical Signals, and AI Suggestions clearly separated. Each item links to source records and action.

### SCR-ANA-002 — Analytics Dashboard

Compact date/context filters, summary strip, focused visualizations, table drill-down, completeness, and last refresh.

### SCR-ANA-003 — Saved Reports

Browse by role/edition; mobile users can run/view. Desktop users with permission can edit controlled filters/columns.

### SCR-ANA-004 — Report Designer

Desktop-preferred. Controlled data sets, fields, filters, grouping, approved formulas, preview, schedule, and access. No arbitrary SQL.

### SCR-ANA-005 — Export Center

Queued/running/completed/expired exports, sensitivity, size, requester, audit, and expiring download.

---

## 30. Configuration Template and Administration Screens

### SCR-CFG-001 — Setup Questionnaire

Business-language questions produce recommended operating template and capability packs.

### SCR-CFG-002 — Template Library

Vendor templates, customer master templates, location variants, sandbox, status, version, dependencies, and usage.

### SCR-CFG-003 — Template Composer

Select industry core and optional packs. Shows dependencies, conflicts, modules, roles, screens, workflows, and pricing/entitlement implications.

### SCR-CFG-004 — Guided Configuration

Sections: Organization, Programs, Intake, Services, Workforce, Transportation, Medication, Family, Notifications, Compliance, Billing, Mobile, AI.

### SCR-CFG-005 — Effective Configuration Inspector

For any setting, shows platform value, industry template, operating template, customer override, location override, payer overlay, effective value, version, and dependency.

### SCR-CFG-006 — Role and Device Preview

Preview as selected role, location, program, and desktop/tablet/phone. Preview does not grant access or expose production data.

### SCR-CFG-007 — Validation and Simulation

Runs configuration health checks, workflow scenarios, permission checks, mobile coverage, missing dependencies, and incompatible settings.

### SCR-CFG-008 — Compare and Publish

Shows change summary, affected locations/records/workflows, customer overrides, migration strategy, approver, effective date, rollback.

### SCR-CFG-009 — Configuration Promotion

Move approved configuration from sandbox/test to production with environment comparison and validation.

### SCR-ADM-001 — Users and Access

Search users, accounts, active roles/scopes, status, MFA/device, last login, delegated access, and risk indicators.

### SCR-ADM-002 — Role Bundle Library

Industry role bundles, permissions, protected rules, custom variants, and usage. Advanced users only.

### SCR-ADM-003 — Feature Entitlements

Standard/premium features by tenant/organization/program/role, including AI voice, advanced analytics, RAG, partner portal, and storage limits.

### SCR-ADM-004 — Integration Configuration

Partner/provider, credentials reference, scopes, mapping, test, health, retry policy, and fallback workflow.

### SCR-ADM-005 — Notification Policy Configuration

Trigger, severity, recipients, channel, acknowledgment, escalation, quiet hours, privacy text, grouping, and test simulation.

---

## 31. Platform Operations Screens

### SCR-OPS-001 — System Health

API, workers, database, Redis, Backblaze, notification providers, search, AI, and integrations. Shows degraded state without exposing secrets.

### SCR-OPS-002 — Job and Queue Monitor

Queue, waiting, processing, failed, oldest age, tenant fairness, retry, and dead-letter. Retry requires idempotency/safety validation.

### SCR-OPS-003 — Integration Failure Queue

Partner, transaction, related business record, error category, attempts, next retry, manual reconciliation, and owner.

### SCR-OPS-004 — Mobile Sync Monitor

Devices, last sync, pending operations, conflicts, rejected records, offline age, and revocation.

### SCR-OPS-005 — Audit Log

Filters by user, authority, tenant, organization, location, program, entity, action, date, device/integration, AI/voice, and correlation ID. Sensitive values masked by policy.

### SCR-OPS-006 — Support Diagnostic Package

Generates configuration/version/health/log metadata without participant content by default. Customer approval required for expanded support access.

---

## 32. Mobile Coverage Matrix

Each screen/function shall be tagged:

- **M-Full:** Full mobile operation
- **M-Simplified:** Focused mobile equivalent
- **M-ViewApprove:** View/approve on mobile; bulk editing desktop-preferred
- **D-Preferred:** Mobile possible but desktop strongly preferred
- **D-Required:** Desktop-only with written justification

Examples:

| Function | Coverage |
|---|---|
| My Work | M-Full |
| Participant lookup | M-Full |
| Intake capture | M-Full |
| Session/visit delivery | M-Full |
| Incident quick report | M-Full |
| CAPA action update | M-Full |
| Transportation driver | M-Full |
| Dispatch reassignment | M-Full/M-Simplified |
| Medication pass | M-Full |
| Claim blocker resolution | M-Full |
| Claim batch generation | M-ViewApprove/D-Preferred |
| Weekly large scheduler | M-Simplified/D-Preferred |
| Workflow visual designer | D-Required |
| Complex report designer | D-Required |
| Data migration mapper | D-Required |

---

## 33. Common Quick-Usability Requirements

1. Routine record view from a list: one interaction.
2. Quick edit or assignment: no more than two interactions.
3. Primary action visible without scrolling on standard mobile screens where practical.
4. Filters fit in one desktop row; advanced filters open in popover/drawer.
5. Users may save personal/shared views.
6. Tables preserve column, order, filter, sort, and density preferences.
7. Side drawers are resizable on desktop.
8. Common actions use consistent labels and placement.
9. Contextual actions appear next to the exception or record that needs them.
10. Do not display empty decorative cards.
11. Empty states explain what the screen does and provide the next action.
12. Skeletons preserve layout; do not show indefinite spinners for page structure.
13. Long-running work returns a job/status record instead of blocking the screen.
14. Every async action prevents double submission through idempotency and UI state.
15. Toasts acknowledge minor success; persistent banners communicate unresolved risk.

---

## 34. Screen-Level Error and Recovery Standards

### 34.1 Draft save failure

Show whether data is safe locally, retry state, and conflict risk. Never navigate away automatically.

### 34.2 Backblaze unavailable

Show document metadata saved and upload queued. Other record work remains usable.

### 34.3 AI unavailable

Show manual entry remains available; preserve source data and draft.

### 34.4 Integration unavailable

Show request queued or manual fallback. Never falsely show partner acceptance.

### 34.5 Permission changed during editing

Preserve local draft, block unauthorized submit, explain access change, and allow secure handoff to an authorized user.

### 34.6 Stale record

Show a human-readable comparison and merge/reload options. Never silently overwrite.

---

## 35. Screen Acceptance Checklist

Every implemented screen must pass:

- Correct role and scope visibility
- Industry-native terminology
- Compact desktop density
- Mobile coverage classification
- Autosave/draft behavior where applicable
- Loading/empty/error/offline states
- Keyboard and accessibility checks
- Context preservation
- No duplicated tasks/notifications for multi-role user
- Server/mock-service authorization revalidation
- Audit event for protected actions
- AI/voice provenance where applicable
- Performance target for first meaningful content

---

## 36. Source-of-Truth Rule

This document controls screen behavior, navigation, validations, and quick usability. Exact visual tokens and layout constraints are governed by `03_Strict_Compact_Mobile_UI_Requirements.md`. Angular route, component, state, and service architecture is governed by `04_Angular_Framework_and_UI_Architecture.md` and `05_Full_Angular_Working_Prototype_Specification.md`.
