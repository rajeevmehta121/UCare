# Unified Care Operations Platform
## Very Detailed Functional Requirements

**Working title:** Unified Care Operations Platform (the “Platform”)  
**Document type:** Functional requirements and product scope  
**Audience:** Product owners, domain experts, architects, implementation consultants, QA, UX, developers, compliance advisors, and AI coding agents  
**Status:** Consolidated requirements baseline  

---

## 1. Purpose

This document defines a configurable, multi-industry, multi-location care operations platform supporting organizations that deliver one or more of the following service types:

- Applied Behavior Analysis (ABA)
- Adult Day Services
- Memory Support and Alzheimer’s Care
- Intellectual and Developmental Disabilities (IDD/I-DD) and Home and Community-Based Services (HCBS)
- Home Care and Personal Care
- Residential and Group Home Services
- Respite Care
- Supported Employment and Community Participation
- Transportation Services
- Related therapy and care-management services as future editions

The Platform must share a common technical and operational foundation while presenting an industry-native experience to each user. An ABA user must experience an ABA application; an adult day user must experience an adult day application; a transportation vendor must experience a transportation partner portal. The common internal architecture must not leak into the daily user experience.

The Platform must prioritize:

1. Ease of use over unlimited configurability.
2. Predefined customization templates over blank-slate configuration.
3. Compact, efficient ERP workflows over oversized SaaS cards and excessive navigation.
4. Mobile compatibility for all routine work.
5. One identity with multiple simultaneous roles.
6. Universal draft preservation for meaningful data entry.
7. Strong security, auditability, and minimum-necessary access.
8. Configurable operational compliance, with customer ownership and vendor suggestions.
9. Asynchronous processing for AI, documents, integrations, notifications, reports, and analytics.
10. Graceful operation when optional services are unavailable.

---

## 2. Product Principles

### 2.1 Shared architecture, industry-native experience

The Platform shall reuse technical services such as identity, workflow, scheduling, documents, notifications, billing, and audit while providing separate industry editions with their own terminology, navigation, screens, calculations, reports, workflows, help content, and mobile workspaces.

### 2.2 Template-first customization

The primary unit of customization shall be a predefined, composable customization template. Customers shall choose an operating template, answer a guided questionnaire, review the resulting configuration, preview it by role and device, and publish it. Customers shall not be required to construct forms, permissions, navigation, or workflows from scratch.

### 2.3 Controlled flexibility

The Platform shall classify every configurable capability as one of:

- **Platform fixed:** cannot be changed by customers because it protects integrity, security, data consistency, or upgradeability.
- **Template controlled:** selected through an industry or operating-model template.
- **Customer configurable:** adjustable through safe, validated parameters.
- **Location overridable:** adjustable only for legitimate local operational differences.
- **Custom integration/development:** exceptional variation implemented through APIs or separate development.

### 2.4 One coherent service-delivery chain

The Platform shall connect:

```text
Referral → Intake → Enrollment → Plan → Authorization → Schedule
→ Transportation/Attendance/EVV → Service Delivery → Documentation
→ Review/Signature → Claim Readiness → Claim → Payment → Outcome
```

Users shall not repeatedly enter the same facts into disconnected modules.

### 2.5 Exception-oriented operations

The Platform shall actively surface exceptions such as uncovered sessions, expired credentials, missing documentation, transportation delays, authorization risk, failed integrations, unresolved drafts, incidents, CAPA actions, and claim holds. Every exception shall explain what happened, why it matters, who owns it, when it is due, and how to resolve it.

### 2.6 Human accountability

AI, SLMs, LLMs, voice commands, and overnight recommendation workers may classify, extract, summarize, draft, rank, and recommend. They shall not autonomously sign clinical records, submit claims, finalize medication records, close serious incidents, change guardian rights, alter treatment plans, or perform other protected actions without deterministic controls and authorized human review.

---

## 3. Product Layers

### 3.1 Platform foundation

The Platform foundation shall include:

- Tenant and subscription management
- Identity and authentication
- User, role, permission, scope, delegation, and separation-of-duty management
- Simplified company-to-facility structure, supporting organizations, facility types, enabled programs, departments, and cost centers
- Person identity and relationship management
- Configuration-template engine
- Workflow engine
- Rules, validations, calculations, and policy engine
- Draft, version, amendment, and provenance framework
- Documents and electronic signatures
- Secure communication
- Notifications, reminders, and escalation
- Integration gateway
- Audit and security monitoring
- Search and knowledge center
- Reporting and analytics framework
- Feature entitlement and premium-tier management

### 3.2 Shared care and operational services

Shared services shall include:

- Referral, intake, waitlist, and enrollment
- Assessments
- Care/treatment/service planning
- Service catalog
- Scheduling and capacity management
- Attendance, EVV, and service delivery
- Authorizations
- Clinical and operational documentation
- Workforce and credential management
- Transportation
- Medication management
- Activities and community participation
- Meals and nutrition
- Facilities, rooms, resources, equipment, and inventory
- Incident, investigation, complaints, quality, CAP, and CAPA
- Billing, claims, payments, denials, and reconciliation
- Participant/family engagement
- External partner and supplier management

### 3.3 Industry editions

Initial architecture shall support:

- ABA Edition
- Adult Day Services Edition
- IDD/HCBS Edition
- Home Care Edition
- Residential Services Edition
- Memory Support capability pack
- Transportation capability pack

Later editions may include speech/OT/PT, senior centers, community mental health, substance-use services, and care management.

### 3.4 Optional intelligence services

- Premium AI assistance
- Premium AI voice and commands
- Advanced analytics and recommendations
- Optional RAG assistant
- Advanced route optimization
- Predictive staffing and authorization analysis

The core Platform shall remain operational without these optional services.

---

## 4. Company, Facility, and Multi-Facility Requirements

### 4.1 Simplified user-facing structure

The normal user-facing operating structure shall be:

```text
Tenant / Company
├── Facilities
└── Organizations (administrative/legal directory; not a required navigation parent)
```

Each facility shall directly identify:

- Its owning organization
- Its facility type
- Its physical address or service-area definition
- Its enabled programs and service lines
- Its operating configuration, capacity, hours, licenses, and local contacts

Users shall normally navigate from Company to Facility. They shall not be forced through ownership-group, region, organization, service-area, and facility-program levels merely to reach daily operations.

### 4.2 Tenant / Company

The tenant is the principal subscription, configuration, and security boundary and shall be presented to customers as their Company or Customer Account.

A tenant may contain:

- One or more organizations/legal entities
- Three, fifty, or more facilities
- Shared users, teams, suppliers, templates, services, and reporting
- Centralized intake, billing, compliance, scheduling, and administration

Production access shall not span unrelated tenants through a standing cross-tenant role. A person who legitimately belongs to more than one tenant shall have a separately governed tenant membership in each tenant and shall explicitly switch authenticated tenant context. Vendor support access shall be time-bound, customer-approved, and audited. A development-only demo navigator may switch among seeded tenants for prototype tours but shall never define production authorization semantics.

For a small provider, onboarding may automatically create one default organization and one facility and hide all unnecessary company-structure administration.

### 4.3 Organization

An organization is the legal or administrative entity responsible for one or more facilities. It is a supporting administrative association, not a mandatory user-navigation layer.

Each organization shall support:

- Legal name and DBA names
- Tax and provider identifiers
- Licenses and accreditations
- Billing and rendering-provider details
- Payer enrollments and contracts
- Bank/accounting integration references
- Legal addresses and contacts
- Data-retention and policy ownership

Every facility shall belong to exactly one organization for a given effective period. Changing a facility's organization shall be effective-dated and shall not rewrite historical responsibility.

### 4.4 Facility

A facility is the primary operating context visible to users. The common `Facility` concept shall support physical and nonphysical operating units, including:

- ABA clinic
- Adult day center
- Group home or residential facility
- Home/community service area
- Supported-employment/community hub
- Transportation depot
- Administrative or central-services office
- Multi-service care center
- Virtual operating facility

Each facility shall support:

- Facility name, code, and type
- Owning organization
- Physical address or geographic service area
- Time zone and operating hours
- Capacity, rooms, resources, and equipment where applicable
- Enabled care programs and service lines
- Facility-specific licenses and identifiers
- Staffing requirements
- Transportation and medication capabilities
- Approved customization template and local parameters
- Local contacts and emergency information

Regions, districts, and facility groups shall be optional tags/groupings for filtering, permissions, reporting, and management. They shall not be required hierarchy levels.

### 4.5 Enabled programs and service lines

A facility may enable one or more care programs or service lines. These shall be managed inside the facility rather than exposed as another mandatory navigation level.

Examples:

```text
Princeton Adult Day Center
- Adult Day Services
- Memory Support
- Senior Wellness
- Transportation
- Medication Administration
```

```text
Central NJ Home Services
- Home-Based ABA
- Community ABA
- Parent Training
- Service Coordination
```

The standard program taxonomy shall include, at minimum:

- ABA clinic
- ABA home/community
- Adult day
- Senior wellness
- Memory support
- IDD day habilitation
- Community habilitation
- Community participation
- Personal assistance
- Vocational training
- Service coordination
- Group home/residential habilitation
- Supported living
- Home care
- Respite
- Supported employment
- Transportation

Internally, a `FacilityProgram` or equivalent record may preserve program-specific templates, permissions, billing identifiers, staffing rules, and enrollment context. The technical term shall not be exposed as a required hierarchy level to normal users.

`ProgramType` identifies an enabled care program, `ServiceDefinition` identifies an individual billable or nonbillable service, and `CapabilityPack` enables optional cross-cutting capabilities. These concepts shall not be used interchangeably.

### 4.6 Home, community, and mobile facilities

Home care, community ABA, service coordination, community habilitation, and mobile therapy shall use a facility type such as `home-community-service-area` or `virtual-operating-facility` rather than requiring a conventional building.

Such a facility may define:

- Counties, ZIP codes, radius, or geographic boundaries
- Mobile teams and coordinators
- Staff travel and mileage rules
- Operating time zone
- Service-area capacity
- Associated depot or administrative address

### 4.7 Shared and cross-facility operations

The Platform shall support:

- Participants receiving services at multiple facilities
- Employees assigned to multiple facilities
- Shared transportation fleets and vendor relationships
- Centralized intake, scheduling, billing, compliance, and document teams
- Facility and company dashboards
- Cross-facility transfers without duplicating the person record
- Cost and revenue allocation by organization, facility, program, and cost center
- Company master templates with controlled facility-level variations

Shared services and central departments shall be represented through assignments and access scopes rather than additional mandatory hierarchy levels.

### 4.8 Historical organization and billing responsibility

Every finalized service, claim, invoice, incident, medication event, transportation trip, and audit packet shall preserve:

- Tenant/company
- Facility
- Responsible organization on the event/service date
- Enabled program or service line where applicable
- Billing/rendering-provider override where contractually required

The organization shall normally be derived from the facility, but the historical organization identifier shall be retained on finalized financial, compliance, and service-delivery records so later restructuring does not change history.

---

## 5. Identity, Users, Roles, and Access

### 5.1 One identity, multiple roles

Each person shall have one account identity and may hold multiple simultaneous roles across different organizations, facilities, enabled programs, cases, and time periods within each active tenant membership.

A user shall never need separate accounts or repeated sign-in to perform different assigned responsibilities inside the same tenant. Where the same person legitimately belongs to several tenants—for example, a supplier serving several customers or a family member connected to unrelated providers—the Platform shall maintain a separate governed tenant membership for each tenant and require an explicit tenant-context switch.

### 5.1.1 Tenant membership

Each tenant membership shall identify:

- User and tenant
- Account relationship type: internal, participant, family, or partner
- Invitation, acceptance, suspension, expiration, and revocation state
- Effective dates
- Default organization/context
- Tenant-specific terms or acknowledgments
- Tenant-specific security and notification settings where applicable

A role assignment, participant relationship, partner grant, or case assignment shall not become effective unless the corresponding tenant membership is active. Suspending one tenant membership shall not automatically disable the person’s memberships in unrelated tenants.

### 5.2 Separation of concepts

The Platform shall separately model:

- Person identity
- Employee or partner relationship
- Job title/position
- Security role
- Workflow responsibility
- Case-specific assignment
- Delegation
- On-call responsibility
- Temporary coverage

### 5.3 Role assignment scope

A role assignment shall include:

- User
- Role bundle
- Tenant/company and organization scope
- Facility and optional facility-program scope
- Effective dates
- Primary/secondary designation
- Assignment source
- Sensitive-data scope
- Optional work-schedule applicability

### 5.4 Permission composition

Permissions from valid role assignments shall normally combine within allowed scopes. The system shall detect toxic permission combinations and apply separation-of-duty controls where a user possesses both submitter and approver permissions.

### 5.5 Seamless multi-role experience

The Platform shall provide:

- One `My Work` queue consolidating tasks, approvals, drafts, exceptions, messages, and recommendations
- Contextual workspaces such as Clinical, Daily Operations, Transportation, Billing, Compliance, and Administration
- Deduplication of tasks and notifications when one user is reached through multiple roles
- Contextual actions on records based on all valid responsibilities
- Fast workspace switching without loss of filters, scroll, or selected record

### 5.6 Delegation

Users shall delegate selected responsibilities through an audited, time-bound process. The receiving user shall continue using their own account. Audit history shall identify both the acting user and delegated authority.

### 5.7 Case-specific access

A user may receive temporary access to a specific intake, incident, complaint, CAPA, authorization appeal, or other case without receiving broad program access. Case-specific access shall end automatically when the assignment or case ends.

### 5.8 Break-glass access

Emergency access shall require:

- Explicit reason
- Strong reauthentication
- Limited scope and duration
- Immediate audit event
- Compliance notification
- Post-access review
- Restricted export behavior

---

## 6. Person and Relationship Management

### 6.1 Shared person identity

The Platform shall use one shared `Person` identity for participants, employees, family members, guardians, partner users, and contacts. Contextual profiles shall define how the person participates in the Platform.

### 6.2 Identity data

Person records shall support:

- Legal and preferred names
- Prior names and aliases
- Pronunciation and preferred communication name
- Date of birth
- Contact channels
- Addresses and address history
- Language and communication preferences
- External identifiers
- Demographic fields configurable by edition and customer policy
- Identity-verification status
- Duplicate-match indicators

### 6.3 Duplicate prevention and merge

The Platform shall provide:

- Duplicate detection during intake, import, and account creation
- Suggested matches with explanation
- Authorized merge
- Reversible unmerge where technically safe
- Preservation of source identifiers and audit history
- Prevention of accidental cross-tenant merge

### 6.4 Relationships

Relationships shall support:

- Parent
- Legal guardian
- Healthcare representative
- Financial guarantor
- Authorized family member
- Emergency contact
- Authorized pickup person
- Temporary caregiver
- Case manager
- External clinician
- Employer/school contact
- Other configurable relationship types

Each relationship shall include effective dates, legal/consent basis, allowed information categories, signing authority, financial authority, pickup authority, and supporting documents.

### 6.5 Participant context

A participant profile shall summarize:

- Active enrollments
- Current facility/program workspace context
- Care team
- Risks and alerts
- Upcoming services
- Authorizations
- Plans and goals
- Transportation
- Medications where applicable
- Family/guardian relationships
- Open incidents or exceptions
- Drafts and pending actions

The profile shall not mix restricted data from unrelated program enrollments without authorization.

---

## 7. Referral, Intake, Waitlist, and Enrollment

### 7.1 Intake engine

The Platform shall provide one shared intake engine rendered through industry-specific templates.

### 7.2 Intake case

An intake case shall support:

- Referral source
- Requested programs and service settings
- Applicant/person identity
- Family and legal relationships
- Payers and coverage
- Required documents
- Screening forms
- Assessments
- Tasks and assignments
- Communications
- Status and workflow stage
- Eligibility decision
- Waitlist placement
- Admission or closure reason
- Full draft and version history

### 7.3 ABA intake template

The ABA intake template shall support diagnosis and diagnostic reports, insurance eligibility, requested ABA setting, availability, school information, existing therapies, parent/guardian consent, BCBA clinical review, assessment scheduling, treatment-plan preparation, authorization, and staffing readiness.

### 7.4 Adult day and memory-support intake template

The template shall support functional status, ADL/IADL needs, cognitive diagnosis, fall and wandering risk, medications, dietary restrictions, transportation needs, caregiver information, advance directives, power of attorney, emergency contacts, caregiver burden, and service-plan preparation.

### 7.5 IDD/HCBS intake template

The template shall support waiver/program eligibility, person-centered preferences, support needs, guardianship, residential/day/community services, behavior and medical supports, transportation, service coordination, authorization, and required state/payer documentation.

### 7.6 Waitlist

Waitlists shall support:

- Program/location/service preference
- Priority factors
- Availability and schedule constraints
- Payer readiness
- Requested start date
- Offer history
- Contact attempts
- Capacity planning
- Reason for hold, deferral, or removal
- Transparent, auditable prioritization rules

### 7.7 Enrollment

Enrollment shall be the operational anchor between a person and a program. It shall contain:

- Responsible organization
- Facility, including physical, virtual, or service-area facility types
- Admission, effective, transfer, and discharge dates
- Status and reason codes
- Payer and authorization relationships
- Care team
- Plan and assessment requirements
- Transportation eligibility
- Service schedule
- Program-specific extensions
- Discharge/transfer history

---

## 8. Assessments

### 8.1 Assessment templates

The Platform shall support vendor-defined, customer-defined, licensed, and jurisdiction/payer-required assessment templates.

### 8.2 Assessment capabilities

- Sections and questions
- Conditional visibility
- Structured scoring
- Interpretation ranges
- Evidence and attachments
- Assessor role requirements
- Review and co-signature
- Effective dates
- Reassessment frequency
- Plan-generation mapping
- Draft and autosave
- Mobile completion
- Voice dictation where licensed

### 8.3 Semantic fields

Standard assessment concepts shall use registered semantic fields so they remain searchable and reportable. Customers shall not recreate standard concepts as duplicate custom questions without warning.

### 8.4 Historical reproducibility

Every completed assessment shall retain the exact template version, calculation version, and answers used at the time of completion.

---

## 9. Care, Treatment, and Service Planning

### 9.1 Shared plan framework

The Platform shall support industry-native plan types using a common framework:

- ABA treatment plan
- Individualized service plan
- Person-centered plan
- Adult day service plan
- Memory-support care plan
- Home-care plan
- Behavior support plan
- Safety plan

### 9.2 Plan structure

Plans shall support:

- Assessment findings
- Strengths and preferences
- Risks
- Goals
- Objectives/targets
- Interventions and support strategies
- Responsible staff/roles
- Service frequency and duration
- Outcome measures
- Review dates
- Signatures and participants
- Approval workflow
- Version history and amendments

### 9.3 Goal and intervention linkage

Service documentation shall be able to link to active plan goals, programs, targets, interventions, and outcomes. The system shall warn when services are documented against expired or inactive plan elements.

### 9.4 Plan review

The Platform shall schedule plan reviews based on template, payer, jurisdiction, customer policy, or significant-change events. Review requirements shall be customer-configurable through predefined options.

---

## 10. Service Catalog

### 10.1 Service definition

Every deliverable service shall be represented by a standard service definition containing:

- Industry edition and program
- Display name and internal code
- Delivery settings
- Unit type
- Duration and rounding rules
- Staff qualification requirements
- Supervision requirements
- Documentation requirements
- Plan-linkage requirements
- Authorization rules
- Billing mappings
- Attendance/EVV requirements
- Participant eligibility
- Transportation dependencies
- Active/effective dates

### 10.2 Service examples

- ABA direct treatment
- ABA supervision
- Parent/caregiver training
- Adult day full day
- Adult day partial day
- Memory-support program day
- Community habilitation
- Respite hourly
- Personal care visit
- Residential daily service
- Supported employment
- Transportation one-way trip
- Group activity
- Meal service

### 10.3 Customer configuration

Customers may enable services, configure rates, select supported settings, and tighten requirements. Customers shall not change the fundamental meaning of vendor-standard services in a way that makes cross-facility analytics unreliable.

---

## 11. Scheduling and Capacity Management

### 11.1 Scheduling modes

The Platform shall support:

- Individual appointments and sessions
- Recurring schedules
- Group activities
- Facility attendance
- Residential shifts
- Home/community visits
- Transportation routes and trips
- Staff shifts and on-call assignments
- Rooms, vehicles, and equipment
- Batch schedule generation
- Exception replacement workflow

### 11.2 Scheduling constraints

Scheduling shall evaluate, where applicable:

- Participant availability and preference
- Family or school availability
- Employee availability
- Credentials and competencies
- Payer/provider enrollment
- Authorization balance and date range
- Service setting
- Travel time and geography
- Continuity of care
- Staff overtime and workload
- Supervision requirements
- Room and resource availability
- Transportation availability
- Staffing ratios
- Caseload limits
- Employee and participant restrictions

### 11.3 Scheduling recommendations

The Platform may rank eligible staff but deterministic rules shall first exclude ineligible candidates. Recommendations shall explain why a candidate is suitable and any warnings.

### 11.4 Schedule exceptions

The Platform shall support callouts, cancellations, participant absences, vehicle breakdowns, weather closures, authorization expiration, staff reassignment, school changes, and alternate locations. Related transportation, family reminders, attendance expectations, and billing implications shall update coherently.

### 11.5 Capacity planning

Managers shall view:

- Program capacity
- Current census
- Planned admissions/discharges
- Waitlist demand
- Authorized service demand
- Staff capacity
- Room and vehicle capacity
- Staffing ratio risks
- Recruitment needs
- Facility and program utilization

---

## 12. Attendance, EVV, and Service Delivery

### 12.1 Service-delivery aggregate

Every delivered service shall have an authoritative service-delivery record linked to:

- Scheduled service, if any
- Participant enrollment
- Staff and supervisors
- Service definition
- Location/setting
- Attendance
- EVV or alternate verification
- Documentation
- Plan goals/interventions
- Authorization usage
- Payroll/time data
- Billing readiness
- Transportation association
- Audit evidence

### 12.2 Attendance

Attendance shall support more than present/absent. Configurable industry states may include:

- Expected
- Arrived
- Transported
- Present
- Temporarily out
- Returned
- Left early
- Family drop-off/pickup
- No-show
- Cancelled by family
- Cancelled by provider
- Hospital transfer
- Completed

### 12.3 EVV

Where enabled, EVV shall support:

- Service type
- Participant
- Service date
- Facility and facility type
- Employee/provider
- Start/end timestamps
- GPS evidence where permitted
- Telephony/manual fallback
- Offline capture
- Correction reason and approval
- Original and corrected values
- Aggregator submission and response
- Rejection and reconciliation
- Claim linkage

### 12.4 Draft versus immutable evidence

User-facing notes and forms may remain drafts. Raw evidence events such as original EVV clock times, login events, delivery receipts, and audit entries shall be recorded immutably when they occur.

### 12.5 Claim-readiness state

The service record shall maintain an incrementally updated readiness status and blocking reasons. Final claim generation shall revalidate authoritative rules.

---

## 13. Documentation and Universal Draft Framework

### 13.1 Universal draft requirement

Every meaningful data-entry process that safely supports incompleteness shall autosave as a draft, including manually entered, imported, voice-created, AI-generated, and document-extracted data.

### 13.2 Draft lifecycle

```text
Not Started → Draft → Ready for Review → Submitted
→ Approved → Finalized → Amended/Corrected
```

Record types may use a subset. Approval, signature, finalization, and external transmission are distinct controls. A record may be internally approved while still awaiting one or more participant, guardian, provider, employee, or partner signatures. A signed record may still require internal approval before finalization. The Platform shall finalize a record only after its configured validation, approval, signature, and publication requirements have been satisfied.

Signatures shall be represented as separate attestation requirements and events rather than as a universal lifecycle status. Submission, signature, approval, finalization, and transmission shall always be explicit where applicable.

### 13.3 Autosave

Autosave shall occur after meaningful changes, section changes, application backgrounding, connectivity loss, AI processing, and voice transcription. The UI shall show saving, saved, local-only, syncing, synced, failed, and conflict states.

### 13.4 Draft validation

Required fields shall not prevent draft saving. Validation shall become progressively stricter at review, submit, sign, approve, and publish transitions.

### 13.5 Draft provenance

Draft and field-level provenance shall support:

- Manual entry
- Voice dictation
- Voice command
- AI-generated
- AI-assisted
- Document extraction
- Import
- Integration
- Template copy
- Prior-record copy

Critical AI-populated values shall require confirmation.

### 13.6 Draft collaboration

The Platform shall support personal drafts and shared/team drafts with ownership, collaborators, section responsibility, comments, optimistic concurrency, conflict comparison, and handoff.

### 13.7 Final record amendment

Finalized records shall not be silently edited. Corrections shall create amendments preserving original content, reason, author, time, and downstream billing/compliance effects.

### 13.8 Documentation types

The Platform shall support:

- ABA session notes and data collection
- Daily notes
- Progress notes
- Shift notes and handoff
- Group activity notes
- Parent-training notes
- Supervision notes
- Medication notes
- Transportation notes
- Incident narratives
- Care conference summaries
- Reassessment and discharge summaries

---

## 14. ABA Edition Requirements

### 14.1 ABA-native terminology and workspaces

The edition shall use client, BCBA, RBT, treatment plan, program, target, trial, prompt, mastery, reinforcement, protocol modification, supervision, and parent training terminology.

### 14.2 Clinical program management

Support:

- Skill-acquisition programs
- Behavior-reduction programs
- Targets
- Mastery criteria
- Prompt hierarchies
- Reinforcement plans
- Baseline, intervention, generalization, and maintenance phases
- Program status and history
- Protocol-change acknowledgment

### 14.3 Data collection

Support:

- Frequency
- Duration
- Latency
- Interval data
- Trial-by-trial data
- Percentage correct
- Prompt level
- ABC data
- Treatment integrity
- Interobserver agreement
- Notes and contextual observations

### 14.4 Clinical visualization

Provide individual and aggregate graphs, phase-change markers, mastery trends, target status, data sufficiency warnings, and export. Large comparative analysis may be desktop-preferred; routine graphs shall work on mobile/tablet.

### 14.5 Supervision

Track:

- BCBA supervision
- RBT supervision
- Trainee fieldwork
- Client-specific supervision
- Group/individual supervision
- Required percentages/hours
- Competency and feedback
- Payer billability
- Upcoming deficits and deadlines

### 14.6 ABA authorization and billing readiness

Support service codes, units, dates, places of service, provider enrollment, supervision requirements, session documentation, parent training, authorization burn rate, reauthorization workflow, and payer-specific overlays.

---

## 15. Adult Day Services Requirements

### 15.1 Daily operations board

Provide a single operational view of:

- Expected participants
- Transportation status
- Arrival/check-in
- Attendance
- Medication tasks
- Meal/dietary exceptions
- Activities
- Staffing ratios
- Early departure
- Return transportation and authorized pickup

### 15.2 Activities

Support activity calendars, group rosters, attendance, participation level, assistance, goal linkage, refusal, community outings, staffing, rooms/resources, and family-visible approved updates.

### 15.3 Meals and nutrition

Support meal counts, dietary restrictions, allergies, texture requirements, intake percentage, hydration, substitutions, vendor delivery, and exception reporting.

### 15.4 Authorized pickup

Support pickup-authorized relationships, identity verification method, PIN/signature, temporary authorization, failed handoff, and escalation.

### 15.5 Billing

Support full/partial day, attendance-based units, transportation add-ons, private pay, Medicaid/waiver programs, meal programs, and contract billing.

---

## 16. Memory Support and Alzheimer’s Care Requirements

### 16.1 Capability-pack model

Memory Support shall be usable within adult day, home care, residential, and care-management contexts.

### 16.2 Specialized information

Support:

- Cognitive diagnosis and stage
- Baseline cognitive/functional profile
- ADL/IADL support
- Wandering/elopement risk
- Fall risk
- Behavioral and psychological symptoms
- Sleep patterns
- Nutrition/hydration
- Toileting/continence
- Skin integrity
- Personalized routines and life story
- Triggers, preferences, and calming strategies
- Caregiver burden and family concerns

### 16.3 Change-from-baseline monitoring

The Platform shall aggregate observations across shifts and services and surface possible meaningful changes without making autonomous diagnoses.

### 16.4 Family care coordination

Support care conferences, family observations, approved updates, advance directives, power of attorney, hospital transitions, and emergency instructions.

---

## 17. IDD/HCBS Requirements

### 17.1 Program types

Support:

- Day habilitation
- Community habilitation
- Residential/group home
- Supported living
- Respite
- Personal assistance
- Community participation
- Supported employment
- Vocational training
- Service coordination

### 17.2 Person-centered outcomes

Documentation shall connect daily service activity to meaningful outcomes such as independence, community participation, employment, choice, relationships, safety, and quality of life.

### 17.3 Residential operations

Support:

- 24-hour schedules and shifts
- Shift handoff
- Household tasks
- Medication administration
- Appointments
- Meals
- Community outings
- Incidents
- Room/bed assignment
- Personal funds
- House expenses
- Vehicle use
- On-call support

### 17.4 Personal funds

Track participant balances, allowances, deposits, purchases, receipts, shared expenses, approvals, reconciliations, and separation of duties.

### 17.5 Community documentation

Mobile workflows shall support low-connectivity community settings with minimal typing, GPS where appropriate, photos/attachments, and offline completion.

---

## 18. Home Care and Personal Care Requirements

### 18.1 Visit operations

Support recurring and ad hoc visits, caregiver matching, travel, EVV, ADL/IADL tasks, care instructions, medication reminders/assistance, family updates, missed visits, and visit exceptions.

### 18.2 Caregiver matching

Match by availability, geography, skill, language, participant preference, continuity, payer requirements, credentials, overtime, and travel.

### 18.3 Consumer-directed and respite services

Support participant/family-directed scheduling, approved workers, budgets/authorizations, respite, and alternative verification rules.

### 18.4 Mileage and travel

Track reimbursable mileage, travel time, participant errands/appointments, personal-vehicle authorization, and cost allocation.

---

## 19. Transportation Management

### 19.1 Service models

Support:

- Organization-operated fleet
- Contracted transportation
- Brokered transportation
- Recurring routes
- Individual trips
- Community outings
- Medical appointments
- Staff travel/mileage
- Transportation-only programs

### 19.2 Transportation profile

Each participant may have:

- Pickup/drop-off addresses and alternatives
- Pickup windows
- Days needed
- Mobility and wheelchair requirements
- Transfer assistance
- Aide/escort requirement
- Cognitive/behavioral risks
- Elopement risk
- Medical precautions
- Equipment/oxygen/service animal
- Authorized handoff persons
- Consent
- Payer authorization
- Maximum ride duration

### 19.3 Route and trip model

The Platform shall distinguish route template, route run, trip, trip leg, stop, passenger assignment, staff assignment, vehicle assignment, and handoff.

### 19.4 Fleet

Track:

- Vehicle identity and VIN
- Seating and wheelchair configuration
- Accessibility features
- Registration and insurance
- Inspections
- Maintenance
- Odometer/fuel
- Emergency equipment
- Sanitation
- Out-of-service status

### 19.5 Driver and aide

Validate licenses, endorsements, background checks, CPR/first aid, passenger-assistance training, wheelchair securement, defensive driving, program competency, and participant-specific requirements.

### 19.6 Dispatch

The dispatch board shall show routes, drivers, aides, vehicles, capacity, passengers, ETAs, delays, missing assignments, and exceptions. Driver mobile shall support vehicle check, route, navigation, boarding, no-show, delay, handoff, incident, and completion.

### 19.7 Handoff

Support timestamp, location, receiving identity, authorization verification, signature/PIN, participant condition, refusal, failed handoff, and exception workflow.

### 19.8 Transportation billing

Support per-trip, one-way/round-trip, mileage, zone, route, escort, accessible vehicle, private-pay, payer-funded, vendor expense, and staff reimbursement models.

---

## 20. Medication Management

### 20.1 Configurable depth

The medication module shall support selectable operating depth:

1. Medication profile only
2. Medication reminder/assistance
3. Medication administration record (MAR/eMAR)
4. Advanced medication management

The ABA edition may use profile-only; adult day and residential programs may enable full administration.

### 20.2 Medication profile

Support medication name, strength, route, frequency, indication, prescriber, pharmacy, effective dates, allergies, interactions/alerts from approved integrations, and documents.

### 20.3 Orders and administration

Support:

- Current order and order version
- Scheduled administrations
- Right participant/medication/dose/route/time verification
- Administration, refusal, omission, late administration
- PRN reason and effectiveness
- Notes and incident linkage
- Barcode scanning where enabled
- Inventory and controlled counts
- Delivery reconciliation
- Nurse review and co-signature

### 20.4 Pharmacy integration

Support new order/refill/change/discontinue requests, acknowledgments, processing, delivery, clarification, unavailable medication, prior authorization, emergency supply, return/destruction, and reconciliation. The Platform shall not autonomously prescribe or change medication orders.

### 20.5 Immutable corrections

Medication administration evidence shall not be silently overwritten. Corrections require reason, authorization, original/new values, and audit history.

---

## 21. Workforce, Credentials, and Employee Lifecycle

### 21.1 Workforce profiles

Support employees, contractors, agency staff, volunteers, interns, trainees, drivers, and external workers.

### 21.2 Employee lifecycle

Support:

- Applicant/onboarding status or HR integration reference
- Employment relationship
- Job position
- Home and eligible facilities
- Program competencies
- Availability
- Credentials
- Background checks and exclusion screening
- Training and competency
- Supervision
- Leave/restrictions
- Performance and corrective actions
- Offboarding and access termination
- Rehire

### 21.3 Credential requirements

Requirements shall be configurable by role, service, payer, state, program, and location. Scheduling shall classify the employee as eligible, eligible with warning, approval required, or ineligible.

### 21.4 Time and payroll export

The Platform shall track scheduled, clocked, EVV, documented, billable, travel, payroll, supervision, and mileage time without incorrectly forcing all concepts to be equal. Approved time and cost allocation shall export to external payroll/accounting systems.

### 21.5 Staffing agencies

Agency workers shall have individual identities, credential validation, assignments, time, performance, incidents, and agency-invoice reconciliation.

---

## 22. Facilities, Resources, Equipment, and Inventory

### 22.1 Facilities and rooms

Support buildings, rooms, activity areas, therapy rooms, medication rooms, kitchens, offices, parking, depots, and other resources with capacity, availability, restrictions, inspections, and maintenance status.

### 22.2 Equipment

Support assistive devices, medical equipment, tablets, communication devices, lifts, safety equipment, and participant-assigned equipment with serial number, ownership, maintenance, assignment, condition, and return.

### 22.3 Supplies and inventory

Support selected care supplies, medication supplies, meal supplies, PPE, vehicle supplies, and facility inventory. The Platform need not become a full warehouse system but shall support minimum/maximum levels, receipt, issue, adjustment, location, expiration, and vendor.

---

## 23. Participant, Patient, and Family Engagement

### 23.1 First-class engagement module

The Platform shall provide tailored experiences for:

- Participant self-service
- Parent/guardian
- Authorized family member
- Healthcare representative
- Financial guarantor
- Authorized pickup person
- Temporary caregiver
- External care team

### 23.2 Participant/family portal

The portal shall support:

- Schedule and attendance
- Confirm/cancel/request reschedule
- Transportation status
- Forms and assessments
- Document upload
- Consents and signatures
- Approved plan/goals and summaries
- Secure messages
- Bills, statements, and payments
- Contact/preferences
- Complaints and feedback
- Multiple dependent switching

### 23.3 Industry experiences

ABA families shall see session schedules, parent training, approved progress, treatment-plan signature, authorization requests, and billing. Adult day/memory families shall see transportation, attendance, care conferences, authorized pickup, approved updates, and documents. IDD/residential families shall see planning meetings, community participation, visits, guardian approvals, and approved residential updates.

### 23.4 Family-submitted information

Family submissions shall be source-attributed and enter review when they affect clinical or operational records. They shall not silently overwrite approved data.

### 23.5 Accessibility

The family/participant experience shall use comfortable density, plain language, mobile-first layout, multilingual support, screen-reader compatibility, and simple account recovery.

---

## 24. Notifications, Mobile Push, and External Reminders

### 24.1 Shared notification platform

The Platform shall support:

- In-app notifications
- Mobile push
- Email
- SMS
- Browser notifications
- Optional voice call for configured critical use
- Dashboard banners
- Task queues
- On-call escalation

### 24.2 Severity

Stable internal severity levels:

- Informational
- Normal
- Important
- Urgent
- Critical

Customers may configure triggers and routing but shall not redefine the technical meaning of critical severity.

### 24.3 Notification versus task

Notifications provide awareness; tasks create accountable work. Notifications may link to tasks but shall remain separate records.

### 24.4 Routing

Routing shall consider role, organization, location, program, care-team relationship, case assignment, on-call schedule, delegation, severity, business hours, and data sensitivity.

### 24.5 Deduplication

One user reached through several roles shall receive one consolidated notification. Related notifications shall be grouped by participant, route, authorization, incident, staff member, or root cause.

### 24.6 Acknowledgment and escalation

Track queued, sent, delivered, opened, acknowledged, assigned, resolved, escalated, and failed. Urgent/critical alerts may require acknowledgment and fallback channels.

### 24.7 External reminders

Patient and family reminders shall support appointment/session, transportation, attendance confirmation, forms, consents, insurance documents, plan review, caregiver training, and billing.

Reminder sequences shall support timing, channels, language, quiet hours, consent, confirmation actions, repeat limits, and staff follow-up when unanswered.

### 24.8 Privacy-safe content

Lock-screen push, SMS, and email subjects shall contain minimum necessary information and direct the user into the authenticated application for sensitive details.

---

## 25. Secure Communication

### 25.1 Communication audiences

Secure communication shall support:

- Employee-to-employee
- Employee-to-participant/family
- Participant/family-to-organization
- Organization-to-pharmacy
- Organization-to-transport provider
- Organization-to-supplier/partner
- Partner-to-partner only when explicitly authorized

### 25.2 Contextual threads

Communication shall be linked to an operational context such as participant, intake, session, trip, medication request, invoice, incident, CAPA, authorization, partner contract, or document request.

### 25.3 Security

All communication shall require authenticated identity, encrypted transport/storage, minimum-necessary authorization, message/attachment auditing, retention, legal hold, and account/session controls.

### 25.4 Drafts

Manually, AI-, and voice-created messages shall autosave as drafts and require explicit send. Sent messages shall be immutable; corrections use follow-up/correction messages.

### 25.5 Attachments

Attachments shall use private Backblaze B2 storage, quarantine, file/type/size validation, malware scan, sensitivity classification, short-lived authorized access, and download audit.

### 25.6 External-channel behavior

Email, SMS, and push normally notify the recipient of secure content rather than carrying sensitive message bodies.

---

## 26. External Partners, Suppliers, and Partner Portal

### 26.1 Partner types

Support:

- Pharmacy
- Transportation provider/broker
- Laboratory
- Physician/medical practice
- Therapy provider
- Staffing agency
- Durable medical equipment supplier
- Meal/catering vendor
- Payer/MCO
- Clearinghouse
- Background-check/credential vendor
- Other service supplier

### 26.2 Partner relationship

Partner relationships shall include contract, customer organization, facilities/programs, services, rates, SLA, credentials, insurance, data-sharing agreement, business associate agreement where applicable, effective dates, contacts, and integration method.

### 26.3 Partner users

Partners shall have individual accounts and partner-side roles. Care organizations shall control customer relationship scope, data access, and transaction permissions. No shared generic credentials shall be permitted.

### 26.4 Partner portal

The portal shall support:

- Requests and assignments
- Accept/reject/clarify
- Status updates
- Deliveries/trips/services
- Documents and credentials
- Secure messages
- Incidents and CAPA collaboration
- Invoices and reconciliation
- Contract and SLA visibility
- Mobile use

### 26.5 Multi-customer partner

One partner may serve several customer tenants/organizations using one identity, but each customer relationship shall be strictly isolated.

### 26.6 Partner performance

Track on-time rate, fill/acceptance rate, accuracy, turnaround, integration failures, invoice discrepancies, incidents, complaints, CAPA, and document compliance.

---

## 27. Incident, Investigation, Complaint, CAP, and CAPA

### 27.1 Incident lifecycle

```text
Draft/Reported → Immediate Response → Triage → Notifications
→ Investigation → Reportability Review → Root Cause
→ Corrective/Preventive Action → Effectiveness Review → Closure
```

### 27.2 Incident types

Support injury/fall, medication, abuse/neglect/exploitation, elopement/missing person, aggression/crisis, transportation, unauthorized handoff, hospitalization, staff injury, privacy/security, property damage, service failure, documentation/billing integrity, and configurable categories.

### 27.3 Rapid initial capture

Frontline users shall initially capture who, what, when, where, immediate safety action, and urgent assistance. Detailed investigation shall follow without blocking initial reporting.

### 27.4 Urgent draft handling

An incident may remain draft while the Platform creates a configurable preliminary internal safety alert for high-risk selections. Preliminary alerts shall clearly state that the incident is unverified/incomplete.

### 27.5 Investigation

Support investigator, witnesses, statements, timeline, evidence, contributing factors, interviews, external agencies, family notification, findings, and approval.

### 27.6 CAP/CAPA

CAPA may originate from incidents, complaints, audits, surveys, deficiencies, security events, billing audits, partner failures, quality trends, or proactive findings.

CAPA shall include containment, problem statement, scope, root cause, corrective actions, preventive actions, owners, due dates, evidence, approval, implementation, effectiveness criteria, monitoring, closure, and recurrence detection.

### 27.7 Root-cause tools

Provide guided Five Whys, fishbone categories, contributing-factor analysis, barrier analysis, and event timeline.

### 27.8 Effectiveness

Completing actions shall not close CAPA. Authorized reviewers shall assess effectiveness as effective, partially effective, ineffective, insufficient evidence, or extended monitoring required.

### 27.9 Multi-location CAPA

Company-level CAPA may generate facility actions and consolidated progress across facilities while restricting confidential details appropriately. Each CAPA shall identify its scope level, affected facilities and optional facility programs, local-action requirement, and roll-up policy.

The Platform shall support:

- One company-level CAPA with multiple facility-scoped actions
- Per-location owners, due dates, evidence, verification, overdue state, and progress
- Consolidated progress based on a declared roll-up policy
- Corporate review after all required local actions are verified
- Restricted local visibility where the corporate finding contains confidential information
- Optional child CAPAs only when each location requires an independent investigation, approval, or closure lifecycle

A CAPA shall not close merely because all local actions are marked complete; the configured effectiveness and corporate-review requirements shall still apply.

---

## 28. Compliance and Quality Management

### 28.1 Customer-owned operational compliance

The Platform shall provide configurable compliance profiles and vendor suggestions based on facility type, services, location, payer, medication, transportation, and operating model. The customer shall review, modify, accept, or reject operational compliance suggestions.

### 28.2 Vendor-protected platform controls

Customers shall not disable tenant isolation, authentication, audit, record integrity, signature attribution, secure transport, AI provenance, access revocation, and other platform-integrity controls.

### 28.3 Compliance suggestion status

Each suggested rule shall support:

- Suggested
- Under review
- Accepted
- Modified
- Rejected
- Confirmed by customer reviewer
- Superseded
- Expired

### 28.4 Compliance requirement model

Requirements shall identify authority/source, jurisdiction, facility/service applicability, effective dates, recommended operational control, evidence, monitoring, owner, and exception response.

### 28.5 Compliance functions

Support:

- Requirement registry
- Compliance calendar
- Credential compliance
- Documentation compliance
- Privacy/consent
- Security risk management
- Internal audit
- Findings/deficiencies
- Regulatory survey response
- Evidence packages
- CAPA
- Policy acknowledgment
- Quality metrics

### 28.6 Customer attestation

Publishing an operational compliance profile shall require an authorized customer attestation identifying configuration version, scope, reviewer, date, and next review.

### 28.7 Audit evidence packet

The Platform shall generate participant/service, employee, incident, CAPA, transportation, and partner evidence packets from linked records.

---

## 29. Authorizations, Billing, Claims, and Revenue Cycle

### 29.1 Payers and coverage

Support commercial insurance, Medicaid, waiver programs, private pay, grants, contracts, managed care, and mixed funding.

### 29.2 Authorization

Track:

- Payer/contract
- Service codes
- Effective dates
- Units/hours/trips/days
- Frequency and setting
- Provider restrictions
- Supervision restrictions
- Remaining, scheduled, delivered, billable, submitted, and paid usage
- Renewal workflow
- Documents and communications

### 29.3 Progressive validation

Validation shall occur at intake, authorization entry, scheduling, pre-service, service completion, documentation, claim readiness, and claim generation.

### 29.4 Billing models

Support claims, invoices, private-pay charges, transportation billing, residential daily rates, adult day attendance, hourly services, group services, vendor expenses, copay/coinsurance/deductible, adjustments, and refunds.

### 29.5 Claim readiness

Each service shall show ready/not ready and exact blocking reasons, with direct actions to resolve.

### 29.6 Claims and remittance

Support claim batches, acknowledgments, rejections, corrections, submissions, remittance, denials, appeals, payment posting, participant responsibility, and reconciliation.

### 29.7 Denial management

Classify denial reason, owner, filing deadline, required evidence, appeal status, payer communication, and outcome. AI may draft an appeal but shall not submit it autonomously.

### 29.8 Financial traceability

Users shall trace scheduled → delivered → billable → submitted → accepted → paid → adjusted/denied.

### 29.9 Accounting boundary

The Platform shall own revenue-cycle and service/vendor reconciliation. General ledger, full accounts payable, tax, and payroll accounting should integrate with external systems rather than be fully implemented initially.

---

## 30. Document Management and Backblaze B2

### 30.1 Storage architecture

Backblaze B2 shall be the default object-storage provider. The application shall use an abstraction so customer-managed storage may be supported later.

### 30.2 Database metadata

The relational database shall store document ID, owner/scope, category, object key, version, filename, content type, size, hash, sensitivity, upload/scan status, retention, legal hold, and audit history.

### 30.3 Private storage

Buckets shall be private. Access shall use backend authorization and short-lived download/upload authorization. Object keys shall not contain names, diagnoses, or other sensitive information.

### 30.4 Versioning

Every document version shall be immutable. New content creates a new version. Finalized records shall reference the applicable version.

### 30.5 Processing

Upload workflow:

```text
Draft metadata → Controlled upload → Quarantine → Checksum
→ Malware scan → Metadata/preview → Available
```

### 30.6 Outage behavior

Backblaze outage shall not block unrelated work. Metadata and local upload queues shall preserve pending documents, with clear status and retry.

### 30.7 Retention and legal hold

Application policy shall be authoritative. Storage lifecycle rules shall not independently delete retained or held documents.

### 30.8 Voice audio

Temporary voice recordings shall use a separate short-retention category, restricted access, and configurable deletion after verified transcription.

---

## 31. Knowledge Center and Optional RAG

### 31.1 Core knowledge center

The standard Platform shall include:

- Policies and procedures
- Product help
- Industry guidance
- Payer manuals
- Training materials
- Emergency plans
- Forms/templates
- Versioning and effective dates
- Approval/publishing workflow
- Full-text/filter search
- Role/scope access
- Employee acknowledgment
- Workflow-linked guidance

### 31.2 RAG optionality

RAG shall be optional and premium. The core product shall not depend on vector search or generated answers.

### 31.3 Future readiness

The knowledge model shall preserve stable IDs, sections/pages, metadata, authority level, scope, sensitivity, version, effective dates, and APIs so later RAG can retrieve authorized, current content with citations.

### 31.4 Structured versus unstructured query

Transactional questions shall use APIs, SQL, rules, or analytics. RAG shall be reserved for unstructured authoritative knowledge. A future assistant may combine both through an orchestrator.

---

## 32. AI, SLM, LLM, and Premium Voice

### 32.1 Hybrid AI architecture

Use:

- Deterministic rules for exact decisions/calculations
- Statistical/optimization models for anomalies, predictions, and routing
- SLMs for classification, extraction, short summaries, field population, local/private tasks, and voice intent
- LLMs for complex synthesis, long-context drafting, cross-document comparison, and conversational analytics
- Human approval for protected actions

### 32.2 AI Gateway

All AI requests shall pass through a provider-neutral gateway handling task routing, permissions, data sensitivity, model selection, prompt/template version, structured output, cost, audit, and fallback.

### 32.3 AI use cases

- Intake/document extraction
- Note-quality screening
- Draft documentation
- Family/partner communication drafts
- Incident/CAPA summary drafts
- Denial/appeal drafts
- Operational summaries
- Cross-location insights
- Knowledge assistant when licensed
- Recommendation explanation

### 32.4 AI output behavior

Material AI output shall default to draft, display source/provenance, highlight assumptions and missing information, and allow edit/reject/undo.

### 32.5 Premium AI voice

Premium voice shall support:

- Context-aware dictation
- Structured-field extraction
- Voice navigation/search
- Voice-created draft tasks/records
- Read-aloud
- Multilingual processing
- Role-specific vocabulary packs

### 32.6 Voice safety levels

- Read-only navigation may execute immediately.
- Reversible low-risk actions may execute with undo.
- Material changes require explicit confirmation.
- Protected actions may be prepared but not finalized by voice.

### 32.7 Privacy

Voice shall be user-initiated, show recording state, use configurable audio retention, avoid ambient listening by default, restrict background/bystander capture, and record whether external processing occurred.

---

## 33. Overnight Analytics and Recommendation Worker

### 33.1 Purpose

A scheduled intelligence worker shall prepare role-specific morning briefs, analytics, exception clusters, trends, risk indicators, and recommendation drafts.

### 33.2 Deterministic facts

Calculate attendance, census, utilization, schedule completion, overtime, transportation performance, authorization usage, claim readiness, credential risk, overdue documentation, incidents, CAPA, and integration failures using exact logic.

### 33.3 Statistical analysis

Use appropriate statistical methods for anomaly and trend detection. AI may explain the finding but shall not invent the underlying fact.

### 33.4 Recommendation record

Each recommendation shall contain title, supporting facts, severity, confidence, expected impact, suggested owner/due date, related records, model source, and user disposition.

### 33.5 User disposition

Users may accept, modify, assign, snooze, dismiss, mark incorrect, or mark resolved. Material actions created from recommendations shall remain drafts until accepted.

### 33.6 Data quality

The worker shall suppress or qualify insights when data is incomplete, unsynchronized, low-sample, or affected by failed integrations.

### 33.7 Processing

Processing shall be incremental, tenant-isolated, time-zone-aware, restartable, auditable, and observable. The UI shall show last successful refresh and completeness.

---

## 34. Reporting, Analytics, and Search

### 34.1 Reporting levels

1. Operational action queues
2. Role dashboards and compact summaries
3. Saved standardized reports
4. Controlled report builder
5. Advanced enterprise analytics/BI integration

### 34.2 Standardized KPI definitions

Cross-location KPIs such as attendance, utilization, cancellation, claim-ready service, overdue note, authorization risk, on-time transportation, and incident rate shall use centrally governed definitions.

### 34.3 Exports

Exports shall be permission-aware, audited, asynchronous for large datasets, stored in Backblaze with expiring access, and capable of masking/watermarking where configured.

### 34.4 Global search

Search shall cover people, enrollments, staff, facilities, programs, services, authorizations, incidents, CAPA, claims, routes, partners, tasks, messages, and documents, with authorization trimming.

---

## 35. Configuration Templates

### 35.1 Template-first onboarding

Customers shall select or receive a recommended complete operating template such as:

- Small ABA Clinic
- Multi-location ABA Provider
- Adult Day Center
- Adult Day with Transportation and Medication
- IDD Day and Community Services
- Residential Group Home Network
- Home Care with EVV
- Multi-service Care Organization

### 35.2 Capability packs

Templates may compose:

- Industry core
- Memory support
- Transportation
- Medication
- Family engagement
- Multi-location
- Centralized intake
- Centralized billing
- Partner portal
- Mobile workforce
- Premium AI voice
- Advanced analytics

### 35.3 Guided questionnaire

Questions shall be business-language, not technical configuration. Responses shall choose validated parameters and capability packs.

### 35.4 Template contents

A customization template may define:

- Enabled modules
- Terminology
- Navigation
- Roles/permissions
- Workspaces
- Forms/fields
- Workflows
- Rules/validations
- Service catalog
- Notifications/reminders
- Dashboards/reports
- Mobile layout
- Family and partner access
- Compliance suggestions
- AI entitlements/settings

### 35.5 Ownership and inheritance

Support vendor templates, customer master templates, location variants, payer/jurisdiction overlays, sandbox templates, and acquisition templates.

### 35.6 Explainability

Every effective setting shall show its inheritance chain and overridden values.

### 35.7 Publication

Template changes shall follow draft, test, review, approval, publish, effective, superseded, archived. Publish shall compile immutable effective configuration snapshots.

### 35.8 Upgrades

Vendor updates shall be compared with customer overrides and never silently overwrite them. Customers may accept all, select, defer, or reject changes.

### 35.9 Performance

Runtime shall use compiled configuration snapshots rather than repeatedly resolving the template hierarchy.

---

## 36. Mobile and Offline Requirements

### 36.1 Mobile coverage

All routine participant, family, staff, manager, transportation, intake, incident, CAPA, authorization, and communication workflows shall be mobile-operable.

Desktop-only shall be limited to justified complex report design, large scheduling grids, permission matrices, migration, advanced workflow design, and high-volume reconciliation.

### 36.2 Mobile compositions

Phone, tablet, and desktop may share data models and controls but shall use device-appropriate page composition. Mobile shall not be a compressed desktop grid.

### 36.3 Offline

Approved users shall be able to view assignment-scoped minimum data and create drafts/events offline. Support encrypted local storage, sync queue, temporary IDs, attachment/audio queue, conflict detection, and visible sync states.

### 36.4 Device capabilities

Support camera, GPS, signature, biometrics, push, microphone, voice recording, barcode/QR scanning, calendar/navigation handoff, and secure storage where licensed and permitted.

### 36.5 Shared devices

Support rapid secure user switching, no shared credentials, current-user indicator, cache cleanup, reauthentication, and device revocation.

---

## 37. Integration Gateway

### 37.1 Integration methods

Support REST APIs, webhooks, SFTP/file exchange, secure email/fax adapters, clearinghouses, EVV aggregators, payer systems, pharmacies, transportation partners, payroll, accounting, payments, and identity providers.

### 37.2 Transaction states

Every integration transaction shall track queued, sent, acknowledged, processing, completed, failed, retrying, dead-lettered, and reconciled.

### 37.3 Reliability

Use idempotency, retries with backoff, circuit breakers, duplicate detection, signed webhooks, rate limits, per-partner credentials, credential rotation, and operational exception queues.

### 37.4 Graceful fallback

Manual/portal workflows shall remain available when external integrations do not exist or are unavailable.

---

## 38. Security, Privacy, Audit, and Data Integrity

### 38.1 Security controls

- HTTPS/TLS
- Encryption at rest
- MFA and SSO options
- Least privilege
- Tenant and scope isolation
- Device/session management
- Secure secrets/key handling
- Rate limiting
- Secure file validation
- Audit protection
- Backup and recovery
- Security incident response

### 38.2 Minimum necessary

Each access and communication action shall evaluate role, organization, program, relationship, case assignment, consent, sensitivity, and purpose.

### 38.3 Audit

Audit shall record identity, authority/role, scope, action, record, before/after where applicable, device/integration, AI/voice involvement, reason, and timestamp.

### 38.4 Support access

Vendor/support access shall be tightly controlled, approved, time-bound, audited, and designed to diagnose configuration without exposing sensitive content unnecessarily.

### 38.5 Data portability

Provide customer export for operational data, documents, configuration templates, and audit history in documented formats, with secure offboarding and deletion workflow.

---

## 39. Performance and Availability Requirements

### 39.1 Performance principles

- Compile configuration on publish.
- Cache effective access profiles.
- Use optimized read models for My Work, dashboards, and lists.
- Coalesce autosave.
- Keep audit append-only and out of normal entity loading.
- Use asynchronous workers for documents, AI, notifications, integrations, reports, and analytics.
- Use delta-based mobile synchronization.
- Preserve graceful degradation.

### 39.2 User-facing targets

Recommended production targets under agreed deployment load:

These targets apply to the real API, database, workers, and integrations. The Angular mock prototype cannot prove backend p95 latency; it shall instead simulate defined fast, normal, slow, degraded, and failure latency profiles to validate loading states, optimistic updates, autosave status, timeout handling, retry, and graceful degradation.

- Routine read API p95 under 300 ms
- Transactional write p95 under 500 ms
- Autosave server acknowledgment p95 under 1 second
- First operational list under 1.5 seconds
- My Work interactive within 2–3 seconds
- Search p95 under 1 second
- Real-time board update visible within 2 seconds

### 39.3 Availability/degradation

Core workflows shall continue when AI, RAG, Backblaze, SMS, push, email, search index, analytics, or partner APIs are temporarily unavailable, with accurate status and queued retry.

---

## 40. Nonfunctional Requirements

### 40.1 Accessibility

Target WCAG 2.2 AA, keyboard navigation, screen-reader semantics, visible focus, scalable text, color-independent status, accessible charts, reduced motion, and touch-safe critical controls.

### 40.2 Usability

- Minimal navigation
- Context preservation
- Role-specific home/workspaces
- Compact desktop density
- Mobile-first frontline work
- Universal drafts
- Inline resolution of exceptions
- Consistent actions and validation
- Plain-language errors

### 40.3 Maintainability

- Modular architecture
- Explicit domain ownership
- Strong types
- No arbitrary customer code/SQL
- Automated architecture, authorization, UI, accessibility, performance, and regression tests
- Observable workers and integrations

### 40.4 Time and localization

Store UTC timestamps and original local offset where needed. Support location/service time zones, daylight-saving transitions, overnight shifts, localized formats, and multilingual external content.

---

## 41. First-Release Boundary Recommendations

The architecture shall preserve all editions, but the first commercial release should deliver full depth in one primary edition and one adjacent edition.

Recommended candidates:

### Option A

- ABA Edition
- IDD/HCBS foundation
- Shared authorizations, scheduling, service delivery, billing readiness, family portal, incidents/CAPA, documents, notifications

### Option B

- Adult Day Services Edition
- Memory Support pack
- Transportation
- Medication
- Family portal
- Attendance/billing
- Incidents/CAPA

Capabilities may be represented in the prototype even when not all are production MVP.

---

## 42. Explicit Initial Exclusions

Unless later prioritized, the initial production implementation should not attempt to provide:

- Full payroll/tax engine
- Full general ledger/accounts payable
- Hospital inpatient EHR
- Skilled nursing full clinical suite
- E-prescribing without qualified certified integration
- Autonomous clinical decisions
- Ambient continuous clinical recording
- Unrestricted low-code scripting
- Customer-written SQL/JavaScript/C#
- Mandatory RAG
- Mandatory microservices/Kubernetes
- Complete support for every state/payer before launch

---

## 43. Definition of Functional Completeness

The requirements baseline is considered functionally represented when a demonstration can show:

1. Three realistic organizations with multiple facilities/programs.
2. One user holding several scoped roles without separate logins.
3. Industry-native ABA, adult day/memory, and IDD/residential workspaces.
4. Template-first organization setup and preview.
5. Intake through enrollment and service delivery.
6. Scheduling with credential, authorization, location, and role checks.
7. Transportation routes, mobile driver actions, and family reminders.
8. Universal autosaved drafts, including AI/voice-created drafts.
9. Incident, investigation, CAPA, and effectiveness review.
10. Participant/family portal and partner/supplier portal.
11. Secure contextual communication and notifications.
12. Pharmacy/transport partner requests and status updates.
13. Authorizations, claim-readiness blockers, claims, and denials.
14. Mobile layouts and simulated offline/sync state.
15. Overnight brief and recommendation drafts.
16. Configurable customer-owned compliance suggestions.
17. Backblaze-oriented document lifecycle represented through mock storage services.
18. Complete audit-visible actions and provenance.

---

## 44. Source-of-Truth Rule

This document defines product behavior. Screen-specific behavior is refined in `02_Very_Detailed_Screens_Navigation_Validations_Usability.md`. Visual constraints are governed by `03_Strict_Compact_Mobile_UI_Requirements.md`. Angular framework architecture is governed by `04_Angular_Framework_and_UI_Architecture.md`. Prototype implementation instructions are governed by `05_Full_Angular_Working_Prototype_Specification.md`.
