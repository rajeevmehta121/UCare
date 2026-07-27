# UCare Intake Configuration Detailed Requirements

Status: Working specification  
Baseline sources:

1. `Docs/Design/CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md`
2. `Docs/Design/_req_v12/unified_care_platform_v1.2/01_Very_Detailed_Functional_Requirements.md`
3. `Docs/Design/_req_v12/unified_care_platform_v1.2/02_Very_Detailed_Screens_Navigation_Validations_Usability.md`
4. `Docs/Design/_req_v12/unified_care_platform_v1.2/03_Strict_Compact_Mobile_UI_Requirements.md`

Date: July 27, 2026

---

## 1. Purpose

This document defines the production-grade intake configuration model for UCare.

The objective is to provide:

- a single shared intake engine
- facility-type and program-aware behavior
- high configurability without creating user confusion
- compact ERP-style administration
- safe defaults through preset templates
- full auditability, drafting, approval, and publication

This specification extends the baseline requirement set. It does not replace it.

---

## 2. Core design principles

### 2.1 Shared engine, specialized behavior

UCare shall use one intake engine across all supported industries and facility types. Behavior shall be determined by:

1. facility type
2. enabled program
3. imported intake template
4. configured tenant/facility overrides
5. payer/jurisdiction rules where applicable

### 2.2 Template-first, configuration-second

Customers shall not be forced to build intake from scratch for common operating models.

The platform shall provide importable preset templates for:

- Adult Day
- Adult Day with Memory Support
- Home Care / Personal Care
- Home and Community Service Area
- IDD / HCBS
- ABA / Behavioral Services
- Assisted Living / Memory Care admissions
- Transportation-only intake where relevant

The user may import a preset, review it, and then customize within allowed bounds.

### 2.3 Compact but understandable

The intake configuration experience shall not expose raw internal metadata as the primary workflow.

Configuration shall be presented as a compact guided workbench with business language:

1. Intake Profile
2. Referral Sources
3. Evidence and Requirements
4. Movement and Decision Rules
5. Review, Validate, and Publish

Advanced controls may exist, but shall remain secondary and collapsible.

### 2.4 Program-driven behavior

The main operational driver of intake behavior shall be the program, not merely the facility.

Hierarchy:

- Company
- Facility
- Program

Region is a facility property, not a hierarchy node.

### 2.5 Locked identity, flexible operations

Facility type may be edited only while the first creation remains in initial draft. Once the first facility definition is confirmed, facility type is locked. Subsequent edit drafts shall not permit facility-type changes.

Program structure, routing, requirements, and evidence rules may be revised through governed draft versions.

---

## 3. Scope of intake configuration

The intake configuration capability shall govern:

- intake stage model
- referral source acceptance
- required data capture
- document and consent requirements
- screening and assessment requirements
- duplicate detection rules
- eligibility decision rules
- payer and authorization readiness requirements
- waitlist behavior
- assignment, routing, and escalation
- admission activation prerequisites
- denial and closure reason governance
- communications and resume flows
- facility/program-specific extensions

The intake configuration capability shall not directly replace downstream clinical assessment authoring, billing engine definition, or workforce scheduling configuration. It may reference those systems and enforce their prerequisites.

---

## 4. Configuration hierarchy and inheritance

### 4.1 Configuration levels

UCare shall support the following configuration levels:

1. Platform baseline
2. Tenant/company baseline
3. Facility-type template baseline
4. Preset template version
5. Facility-level override
6. Program-level override
7. Payer/jurisdiction conditional rule where supported

### 4.2 Effective configuration

The runtime effective intake configuration shall be the resolved output of inherited settings plus allowed overrides.

The user shall be able to inspect each configured value as one of:

- inherited
- overridden locally
- protected by imported template
- protected by policy
- conditionally controlled by payer/jurisdiction

### 4.3 Override guardrails

Each template rule or field shall declare whether it is:

- required and locked
- defaulted but editable
- optional and addable
- hidden unless enabled by capability or license

---

## 5. Facility type and program model

### 5.1 Facility type

Every facility shall have one primary facility type selected at creation. Examples:

- Adult Day Center
- Home / Community Service Area
- Assisted Living
- Memory Care
- ABA Center
- Transportation Depot

Facility type shall determine:

- available program types
- available preset intake templates
- allowed evidence and assessment bundles
- supported referral channels
- suggested routing and ownership roles
- applicable compliance and approval hints

### 5.2 Program definition

Each facility may define one or more programs. Programs may share the facility identity but have separate intake behavior.

A program record shall include:

- program name
- program type
- service setting
- operating status
- intake enabled flag
- capacity reference
- age/population constraints where relevant
- payer participation summary
- owner organization
- linked intake template
- linked service package/capability packs

### 5.3 Program examples

Examples:

- Adult Day Social Program
- Adult Day Medical Program
- Memory Support Day Program
- Home Care Personal Assistance
- Respite
- Dementia Home Support
- ABA Center-Based
- ABA In-Home
- IDD Community Participation

---

## 6. Preset template library

### 6.1 Template library structure

The platform shall provide a preset template library with:

- template name
- intended facility type
- intended program type
- supported geographies/jurisdictions if any
- supported payer model if any
- version
- summary of included steps and rules
- summary of protected vs editable sections

Each preset template shall also declare:

- supported facility types
- supported program types
- target operating model
- source intake complexity level: minimal, standard, advanced
- required companion capability packs
- optional companion capability packs
- required licensed content if any
- default validation profile
- default routing profile
- default evidence profile
- migration compatibility notes

### 6.1.1 Template composition model

A preset template shall be composed from modular bundles rather than one monolithic configuration blob.

Required bundle categories:

- profile bundle
- source bundle
- evidence bundle
- movement bundle
- reason-code bundle
- notification bundle
- document-checklist bundle
- validation bundle

This is required so the platform can:

- reuse common patterns safely
- compare changes clearly
- support partial overrides
- upgrade presets without unpredictable drift

### 6.1.2 Template protection levels

Every bundled rule shall declare one protection level:

- system protected
- preset protected
- customer default
- customer managed

`system protected` means not editable by customer.

`preset protected` means customer can keep or replace only through controlled override acknowledgement.

`customer default` means editable but shipped with defaults.

`customer managed` means fully customer-owned after import.

### 6.1.3 Template bundle internals

Each template bundle shall be stored with:

- stable bundle code
- display label
- bundle category
- source preset id
- source preset version
- owner layer
- applicability conditions
- protection level
- effective status
- effective dates
- change fingerprint

Each bundle rule shall store:

- stable rule key
- business label
- concise explanation
- rule type
- data type
- allowed values
- default value
- visibility condition
- required condition
- validation behavior
- severity on violation
- dependency references
- audit classification

### 6.1.4 Template upgrade and drift behavior

When a newer vendor preset is introduced, the platform shall:

- detect customer configurations derived from older preset versions
- show differences between original preset, current preset, and customer draft/live configuration
- distinguish vendor changes from customer overrides
- allow selective adoption into a new draft

The system shall not silently overwrite customer-managed settings.

### 6.1.5 Template compatibility matrix

The platform shall maintain a compatibility matrix across:

- facility type
- program type
- service setting
- care model
- payer model
- portal mode
- capability pack set

Import attempts shall be blocked or warned based on this matrix.

### 6.2 Import flow

The user shall be able to:

1. choose a facility
2. choose a program
3. browse recommended presets
4. compare preset summaries
5. import one preset into a draft
6. customize allowed items
7. validate
8. approve and publish

The import flow shall also support:

9. import in preview-only mode
10. import as inactive draft
11. import and compare against current live configuration
12. import and defer unresolved items into a guided task list

### 6.2.1 Minimal import modes

The user shall be able to start from one of the following modes:

- Best practice preset
- Preset + local copy from another program
- Copy existing live configuration
- Minimal blank skeleton

The platform shall recommend one mode based on facility type and program type.

### 6.2.2 Post-import task generation

After import, the system shall create a guided checklist containing:

- unresolved required fields
- unassigned owner roles
- disabled but recommended sources
- unconfirmed reasons/lookups
- unresolved validation blockers
- optional optimization recommendations

Each checklist item shall deep-link to the exact step and section.

### 6.3 Preset comparison

Preset comparison shall show:

- referral channels included
- required documents
- required screenings
- duplicate rules
- eligibility gates
- waitlist behavior
- routing ownership
- publication readiness

Preset comparison should also show:

- stage model
- conditional sections
- protected rules
- portal/family completion capability
- waitlist capability
- authorization capability
- escalation strictness
- expected implementation effort
- recommended use cases

### 6.4 Copy and derive

Users with proper rights shall be able to:

- copy an existing facility/program intake configuration into a new draft
- derive a new draft from a preset or a live configuration
- compare current live vs draft vs source preset

---

## 7. Intake configuration workbench

### 7.1 Workbench structure

The primary configuration workspace shall use five compact guided steps:

1. Profile
2. Sources
3. Evidence
4. Movement
5. Publish

The stepper shall remain compact, single-line where possible, and business-readable.

The workbench shall persist:

- facility and program context
- draft status
- last saved timestamp
- blocker count
- warning count
- compare source
- primary actions

The workbench shall not repeat large guidance banners between steps.

### 7.2 Step 1: Profile

Purpose: Define what this program accepts and the general intake shape.

Configurable items:

- facility type summary
- program identity
- intake template name
- service settings accepted
- age/population applicability
- visit pattern or operating model
- required profile sections
- intake stage model
- waitlist allowed flag
- resume by family/partner allowed flag
- self-referral allowed flag
- walk-in allowed flag
- intake complexity mode
- first-contact capture mode: referral-first, direct-admission, mixed
- portal use mode: none, staff-assisted, family self-serve, partner portal
- intake SLA profile
- admission target profile
- duplicate matching strictness baseline

Additional configurable items:

- intake case naming format
- case identifier prefix where permitted
- timezone for SLA calculation
- business-calendar profile
- default urgency baseline
- referral-first vs direct-admission mode
- provisional admission allowed flag
- multi-program request allowed flag
- internal-transfer intake behavior

The Profile step shall also display a compact plain-language summary:

- who this intake is for
- how referrals can arrive
- what must be collected before admission
- who usually reviews it
- whether waitlist is used

### 7.2.1 Profile rule semantics

`referral-first` means minimal first-contact capture is allowed, with later completion.

`direct-admission` means greater completeness is expected before early movement.

`mixed` means different sources may use different first-contact thresholds.

`provisional admission` means a governed limited-status enrollment may start before all non-critical evidence is complete.

`multi-program request` means a single case may express interest in multiple programs, but final activation must still land on one target enrollment.

### 7.3 Step 2: Sources

Purpose: Define where referrals can come from and what each source requires.

Supported referral source examples:

- Hospital discharge
- Physician or clinic
- Payer or case manager
- Family / guardian
- Walk-in
- Phone intake by staff
- Web referral
- Internal transfer
- Partner agency
- School
- Community organization

Per-source configuration:

- enabled/disabled
- display label
- source category
- default priority
- expected response SLA
- intake owner role
- required minimum fields
- required minimum documents
- duplicate review strictness
- communication route
- portal/resume eligibility
- after-hours handling
- intake form variant
- default assignee or team
- service-setting restrictions
- payer restrictions
- file upload allowance
- allowed start mode: draft only, fast-track, full intake
- response deadline
- auto-close stale referral policy
- source-specific required consent set
- source-specific duplicate match policy

Additional per-source fields:

- source status
- source display order
- allowed languages
- intake script/instructions
- expected referral packet type
- intake capture surface
- accepted file types
- attachment size policy
- source confidence score when digitally imported
- source dedupe weighting
- allowed program subset
- source-specific closure reasons
- source-specific reopen permission
- source-specific after-hours queue

Clarification: an enabled channel means a referral source path that the facility/program accepts operationally. Example: walk-in may be enabled while hospital discharge is disabled for a social adult day program.

### 7.3.1 Source presets

The platform should ship source presets such as:

- hospital discharge pack
- physician referral pack
- family inquiry pack
- walk-in pack
- payer case management pack
- partner portal pack
- school referral pack

These presets shall prefill likely field requirements, SLA expectations, and routing ownership.

### 7.3.2 Source operating rules

For every active source, the system shall explicitly define:

- minimum fields to create a case
- minimum fields to assign an owner
- minimum fields to leave first stage
- whether attachments are mandatory at first contact
- whether duplicate review occurs before or after case creation
- whether resume later is allowed
- whether automatic outbound communications are allowed

### 7.4 Step 3: Evidence

Purpose: Define what must be collected before movement or admission.

Evidence types:

- identity and demographics
- legal relationship / consent
- diagnosis / clinical report
- physician order
- functional screening
- cognitive screening
- medications
- diet/allergy details
- transportation information
- payer coverage
- authorization
- school information
- prior services / existing therapies
- risk and safety information
- emergency contacts
- advance directives / POA

Per evidence item:

- applicable stage
- required / optional / conditional
- who may submit it
- who may review it
- expiry rule
- version requirement
- accepted source types
- whether absence blocks stage movement
- whether absence only warns
- whether AI/document extraction may prefill
- whether reviewer attestation is required
- whether secondary review is required
- whether document may satisfy multiple evidence rules
- whether field-level completeness is enough or document is required
- whether the item is person-level, program-level, or episode-level
- whether collection may be deferred post-admission
- late-arrival handling rule

Additional per-evidence fields:

- evidence code
- source form or document mapping
- accepted freshness window
- manual entry allowed flag
- extraction-only flag
- structured fields required
- reviewer role
- secondary reviewer role
- appealable-if-missing flag
- exception reason catalog
- replacement supersedes prior version flag
- retention lock flag

### 7.4.1 Evidence grouping

Evidence shall be grouped for usability into compact business sections:

- Identity
- Relationships and consent
- Clinical and support information
- Coverage and authorization
- Safety and risk
- Operations readiness
- Program-specific requirements

The user shall not be forced to maintain one long flat list.

### 7.4.2 Evidence satisfaction logic

Each evidence item shall use one explicit satisfaction model:

- field-only
- document-only
- field-or-document
- field-and-document
- reviewer-attested
- derived-from-other-evidence

### 7.4.3 Conditional evidence rules

Evidence conditions shall support readable logic based on:

- facility type
- program type
- source
- payer
- authorization required flag
- age band
- diagnosis category
- service setting
- transportation need
- guardian present flag
- memory-support flag
- ABA flag
- HCBS / waiver flag

### 7.5 Step 4: Movement

Purpose: Define who owns each stage and what controls movement and decisioning.

Movement configuration includes:

- stage list and order
- owner role per stage
- queue routing rules
- escalation rules
- backward movement reason requirement
- duplicate hard-stop vs review
- eligibility review routing
- payer verification requirements
- authorization readiness checks
- waitlist placement rules
- admission activation gate
- denial reason catalog
- closure reason catalog
- manual override permissions
- aging thresholds
- reminder cadence
- escalation recipients
- stage-specific reopen rules
- stage-specific note requirements
- decision authority matrix
- auto-assignment logic
- auto-move eligibility
- weekend/holiday handling
- linked task template

Additional movement fields:

- stage code
- stage display label
- stage family
- intake clock policy
- owner queue
- fallback queue
- maximum aging threshold
- soft aging threshold
- reopen limit
- note-on-entry requirement
- note-on-exit requirement
- reminder schedule
- allowed bulk actions
- human review required flag
- stage completion summary requirement

### 7.5.1 Decision authority model

The Movement step shall support distinct control over:

- who may recommend
- who may review
- who may approve
- who may deny
- who may reopen
- who may override

The system shall not assume the same role for all decision actions.

### 7.5.2 Movement graph definition

Each stage shall explicitly define:

- allowed predecessors
- allowed successors
- blocked successors until conditions pass
- skip-stage permission
- auto-move permission
- backward movement policy

### 7.5.3 Waitlist and admission logic

If waitlist is enabled, the movement model shall define:

- eligible stages for waitlist placement
- who may place on waitlist
- required evidence before waitlist
- hold reason catalog
- exit triggers
- outreach cadence
- payer readiness expectation before offer

If admission is enabled, the model shall define:

- admission-ready criteria
- activation approver
- activation blockers
- post-activation tasks
- downstream handoff targets

### 7.6 Step 5: Publish

Purpose: Validate readiness and govern release.

Publish step includes:

- configuration summary
- unresolved warnings
- blocking validation errors
- impacted programs/facilities
- draft version number
- approver requirements
- compare current live vs draft
- effective date
- publish notes
- unresolved advisory items
- impacted runtime cases count if any
- rollback candidate version
- dependency warnings
- signoff checklist

### 7.6.1 Publish package

A publish action shall generate a governed package containing:

- effective resolved configuration
- version number
- source preset reference
- diff from current live
- validation results
- approver identity
- publication timestamp
- user-entered release notes

The publish package shall also include:

- resolved lookup references
- rule dependency map
- protected-rule override acknowledgements
- validation snapshot
- effective stage graph
- active source inventory
- active evidence inventory

### 7.6.2 Section-level publishing safeguards

Saving one step or one section shall never be presented as publication. Only validated, approved, and activated versions change runtime behavior.

---

## 8. Required user experience behavior

### 8.1 Primary mode

The default mode shall be guided configuration, not raw record administration.

### 8.2 Advanced mode

An advanced panel may expose more granular controls, but it shall:

- remain optional
- be collapsed by default
- explain the impact in plain business language
- never require the user to understand internal system tables

### 8.3 Compactness

The workbench shall conserve space aggressively:

- summary metrics in one compact row
- no oversized decorative cards
- two/three-column form grids on desktop
- sticky action bar for validate/publish
- split list/detail where it improves scanning

### 8.4 Explainability

Every major rule group shall have a concise explanation:

- what this controls
- when it is used
- what happens if it is missing

### 8.4.1 Inline guidance standards

The UI shall provide:

- compact helper text below unfamiliar controls
- examples for business terms
- preview labels such as `Blocks admission`, `Warns only`, `Used for walk-ins`
- change impact hints before save where the blast radius is meaningful

The UI shall not provide:

- long instructional paragraphs in the main workspace
- repeated guidance blocks consuming vertical space
- raw JSON- or schema-like descriptions

### 8.4.2 Change-impact explanation

Before saving meaningful changes, the UI should summarize impact in compact language such as:

- affects all new walk-in referrals
- changes admission blockers for this program
- changes who receives escalations
- changes active denial reason choices

### 8.6 Extreme ease-of-use rules

The configuration experience shall optimize for occasional administrators, not only power users.

Required behavior:

- one primary call to action per step
- autosave with clear saved state
- no requirement to understand internal configuration order
- recommended default always visible
- unresolved items summarized in plain language
- one-click reset to imported preset for a section
- one-click copy from another program for a section
- compact sticky summary of remaining blockers
- section-level completion indicators
- no more than one dense decision row per rule where possible

Additional ease-of-use constraints:

- default choices appear before advanced choices
- repeated labels use the same wording across steps
- all blocking items include a reason and fix hint
- long lists support search and compact filters
- each step supports `show only blockers`
- each step supports `show all active rules`

### 8.7 Guided operating modes

The workbench shall support three operating modes:

- Basic
- Standard
- Advanced

`Basic` shall hide non-essential controls and target fast implementation.

`Standard` shall expose normal operational controls.

`Advanced` shall expose granular overrides and policy details.

Switching modes shall not lose data.

### 8.8 Ease-of-use assistant panels

The user shall have access to compact optional side panels for:

- Recommendations
- Missing items
- Impact preview
- Compare to preset
- Sample runtime outcome

Only one side panel should be expanded at a time to preserve space.

### 8.9 Terminology standards

The UI shall use consistent business wording:

- `Referral source`, not `Channel entity`
- `Required evidence`, not `Artifact dependency`
- `Move stage`, not `Transition node`
- `Publish`, not `Promote configuration`
- `Program`, not `FacilityProgram`

### 8.5 Preview and simulation

The user shall be able to preview:

- what a new referral will see
- which fields show for a given referral source
- which items block movement
- what queue ownership will result
- whether the case would be admitted, reviewed, waitlisted, or denied

Simulation inputs shall include:

- facility
- program
- referral source
- payer readiness
- missing documents
- urgency

The simulation result shall explicitly answer:

- can the case be created
- can it move forward
- what blocks it
- who owns it next
- whether it can be waitlisted
- whether admission is allowed
- which configured rules produced the outcome

The simulation result shall clearly answer:

- can the case be created
- can the case move forward
- what blocks it
- who owns it next
- whether it is eligible for waitlist
- whether admission is allowed
- which rules produced the result

---

## 9. Intake runtime model

### 9.1 Standard stage families

The shared engine shall support standard stage families, while allowing template-specific labels:

- New
- Screening
- Evidence collection
- Eligibility review
- Authorization / payer readiness
- Waitlist
- Admission ready
- Enrolled
- Closed / denied

### 9.2 Template-specific variants

Examples:

- ABA may include Diagnostic Review and Assessment Scheduling
- Adult Day may include Transportation Review and Trial Visit
- HCBS may include Waiver Verification and Service Coordination Review
- Assisted Living / Memory Care may include Suitability Review and Move-In Readiness

### 9.3 Stage policies

Each stage shall support:

- entry criteria
- exit criteria
- due date policy
- owner role
- escalations
- required tasks
- required evidence
- allowed next stages
- allowed previous stages
- approval requirement

---

## 10. Template bundles by care model

### 10.1 Adult Day

Default bundle should include:

- Family / guardian
- Physician / clinic
- Hospital / rehab
- Walk-in
- Web inquiry

Required evidence should typically include:

- demographics
- emergency contacts
- payer or payment plan
- ADL/IADL summary
- cognitive diagnosis or memory concerns if applicable
- medication list
- diet/allergy details
- transportation pickup/drop-off details
- caregiver and legal contact details

### 10.2 Adult Day with Memory Support

Should add:

- wandering/fall risk
- behavioral concerns
- caregiver burden
- advance directives / POA
- enhanced supervision suitability review

### 10.3 Home Care / Personal Care

Should include:

- family / guardian
- hospital discharge
- payer / case manager
- walk-in
- web inquiry

Should emphasize:

- service location and access instructions
- visit pattern
- caregiver matching profile
- authorization / waiver readiness
- travel and geography rules

### 10.4 IDD / HCBS

Should include:

- waiver and program eligibility
- guardianship
- person-centered preferences
- support needs
- transportation
- service coordination
- payer/state evidence bundle

### 10.5 ABA

Should include:

- diagnostic reports
- requested ABA setting
- school information
- existing therapies
- parent/guardian consent
- BCBA review
- assessment scheduling
- authorization and staffing readiness

### 10.6 Assisted Living / Memory Care admissions

Should include:

- referral/lead capture
- resident suitability
- financial and eligibility readiness
- care level fit
- room or service availability
- move-in readiness checklist

---

## 11. Facility and program administration requirements

### 11.1 Facility definition

Facility management shall support:

- facility identity
- locked facility type after initial confirmed save
- address or service area
- region tags
- time zone
- owning organization
- operating hours
- local contact
- lifecycle status: Draft, Approved, Active, Suspended

### 11.2 Program administration

Program administration shall be a dedicated facility workspace, not hidden inside intake.

Each program shall allow:

- program type selection
- service line naming
- intake enabled toggle
- linked template selection
- capacity linkage
- intake owner designation
- payer participation summary
- service-package association
- age band
- population served
- day/time pattern
- admission capacity model
- waitlist enabled flag
- transportation applicable flag
- medication handling applicable flag
- portal participation flag
- service geography constraints where relevant
- program lifecycle status

Each program shall also define:

- default intake preset
- default waitlist policy
- default source set
- direct walk-in allowed flag
- shared vs isolated waitlist behavior
- transport evidence applicability
- medication evidence applicability

### 11.3 Configuration location

Facility definition, program administration, and intake configuration shall remain separate but linked experiences:

- Facility Definition
- Program Management
- Intake Configuration

This is required for clarity and ease of use.

---

## 12. Validation rules

### 12.1 Draft save

Draft save shall allow incomplete configuration with warnings.

Draft save shall also:

- stamp user and timestamp
- recompute step completeness
- preserve draft-only warnings
- never change live runtime behavior

### 12.2 Validation pass

Validation shall check:

- facility/program context completeness
- source coverage
- stage ownership
- required evidence consistency
- document stage compatibility
- duplicate-rule completeness
- waitlist coherence
- payer/authorization rule coherence
- publish prerequisites

Validation shall produce severity levels:

- info
- warning
- blocking

Validation shall produce scope labels:

- section
- step
- program
- facility
- publish package

Validation output shall include:

- rule key
- human-readable message
- severity
- affected step
- affected section
- recommended fix action
- whether auto-fix is available

### 12.2.1 Configuration integrity validation

The system shall validate:

- locked facility type consistency
- program type compatible with facility type
- imported preset compatible with facility/program
- effective date ordering
- duplicate code conflicts in lookups
- missing approver role mapping
- missing owner assignment
- invalid stage graph loops
- orphaned required sections
- rule references to disabled capability packs

### 12.2.2 Field coverage validation

The system shall validate that the configuration defines capture or explicit non-applicability for the following field families where relevant:

- person legal name
- preferred name
- DOB
- sex / gender fields per policy
- address and service address
- phone
- email
- language
- interpreter need
- emergency contact
- guardian / POA
- consent status
- referral source
- referral received date/time
- requested start date
- requested program
- requested setting
- payer
- member / subscriber identifiers
- authorization number and period
- primary diagnosis or reason for service where relevant
- medication summary
- allergy / dietary summary
- fall / wandering / safety indicators where relevant
- transportation need
- pickup/drop-off notes where relevant
- school information where relevant
- caregiver availability and contact where relevant
- service area / geography notes where relevant
- closure reason
- denial reason

Where a field family is not applicable, the configuration shall explicitly record one of:

- not applicable by care model
- not applicable by source
- not applicable by payer
- intentionally deferred post-admission

### 12.2.3 Cross-step validation

The system shall validate cross-step coherence such as:

- a source requiring a document must map to an evidence rule
- a blocking evidence rule must map to at least one stage
- a waitlist-enabled program must define waitlist movement behavior
- an authorization-required program must define authorization capture and readiness
- a family portal source must define resumable capture sections
- a walk-in-enabled source must define minimum immediate capture fields
- a denial decision path must define denial reasons and decision authority
- an admission-ready stage must define activation gate logic

### 12.2.4 Publish readiness validation

The system shall block publish when:

- no active source is enabled
- no stage owner is assigned
- a protected required evidence item is removed
- a required decision authority is missing
- effective dates overlap illegally
- the selected preset is incompatible with program type
- required coded reasons are inactive
- a stage can be entered but has no allowed exit path
- the live rollback target is invalid

The system shall also block publish when:

- an active source has no minimum creation fields
- a blocking evidence item has no reviewer path
- a waitlist-enabled program lacks hold reasons
- an admission-ready path lacks activation authority

### 12.2.5 Runtime safety warnings

The system shall warn, even if not blocking, when:

- only one source path exists
- all sources use the same owner creating concentration risk
- all evidence items are blocking at first contact causing intake friction
- a walk-in source requires too many fields for front-desk use
- reminder cadence is missing on long-lived stages
- escalation windows exceed operational targets
- too many manual overrides are permitted
- closure reasons are overly generic

The system should also warn when:

- walk-in flow is high-friction for front-desk use
- direct-admission mode lacks sufficient gates
- referral-first mode lacks enough first-contact data
- required evidence has no assigned reviewer
- escalation exists without fallback ownership

### 12.3 Approval gate

Approval shall require:

- no blocking validation errors
- named approving authority
- draft change summary
- security scope review where sensitive settings changed

Approval should also require:

- protected-rule override acknowledgement
- compare view review
- warning disposition for non-blocking issues
- attestation that impacted programs were reviewed

### 12.4 Activation gate

Activation shall require:

- approved status
- no blocking unresolved issues
- published version reference
- effective date

Activation should also validate:

- only one active version exists for the scope
- effective date does not conflict with scheduled versions
- referenced lookup values are active on effective date

---

## 13. Security and permissions

### 13.1 Configuration permissions

Permissions shall be granular. Example actions:

- view intake configuration
- create draft
- edit sources
- edit evidence rules
- edit movement rules
- validate draft
- approve draft
- publish active version
- rollback to prior approved version

Additional permissions should support:

- compare against preset
- import preset
- copy from another program
- manage reason catalogs
- manage source presets
- override protected defaults
- manage future-dated versions
- simulate runtime behavior
- view audit detail

### 13.2 Scope

Permissions shall be evaluated by:

- tenant/company
- organization
- facility
- program

### 13.3 Separation of duties

The platform should support optional separation of duties where:

- one role drafts
- another validates
- another approves/publishes

### 13.4 Audit

Every change shall record:

- who changed it
- when
- what changed
- previous value
- resulting effective version
- approval and publication notes

The audit view should also indicate:

- whether a change came from template import, copy, manual edit, or rollback
- which step/section was changed
- whether the changed rule was protected, defaulted, or customer-managed

---

## 14. Versioning and lifecycle

### 14.1 Drafting

Intake configuration changes shall occur in draft.

### 14.2 Version states

Configuration versions shall support:

- Draft
- Approved
- Active
- Retired

### 14.3 Live safety

Editing a live version directly is prohibited. A new draft shall be created from the current active version.

### 14.4 Effective dating

Configurations may be future-dated when operationally safe.

### 14.5 Rollback

Rollback shall restore a prior approved version through a governed activation action, not through silent data replacement.

---

## 15. LookType and LookupValue structure

UCare shall use a centralized `LookType` and `LookupValue` model for configurable coded lists where appropriate.

Examples:

- referral source category
- intake stage reason
- denial reason
- closure reason
- document source
- urgency
- relationship type
- authorization status

Requirements:

- business-readable labels
- optional tenant overrides
- effective dates
- active/inactive flags
- display order
- semantic code stability
- audit history

The platform shall avoid proliferating isolated lookup tables unless there is strong domain justification.

Critical note: `LookType` and `LookupValue` shall support reference data management, but the intake workbench shall not force normal users to administer intake through raw lookup maintenance screens.

Recommended intake `LookType` families:

- referral-source-category
- referral-priority
- intake-stage
- stage-backward-reason
- eligibility-outcome
- denial-reason
- closure-reason
- waitlist-hold-reason
- document-source
- consent-type
- relationship-type
- urgency
- transportation-support-level
- risk-indicator-type
- authorization-status
- communication-route

Each `LookupValue` used in active intake rules shall support active/inactive validation and in-use protection.

### 15.1 Lookup governance rules

Lookup families used by intake shall support:

- code uniqueness within look type
- label uniqueness within effective scope where required
- inactive protection when referenced by active runtime configuration
- rename without breaking semantic code
- alias support for wording changes
- tenant override while retaining inherited semantic root

### 15.2 Lookup usage boundaries

`LookType` and `LookupValue` shall be used for:

- coded reasons
- coded categories
- selectable statuses
- stable business enumerations

They shall not be used as the sole authoring mechanism for:

- full stage graph definition
- evidence dependency logic
- publish workflow control
- complex movement rules

---

## 16. Non-functional requirements for usability

### 16.1 Time to configure

A typical customer using a preset template should be able to stand up a valid intake flow for one program in materially less time than full custom build.

### 16.2 Cognitive load

The system shall prefer:

- sensible defaults
- inline explanations
- progressive disclosure
- compare and preview
- compact summaries

The system shall avoid:

- duplicated controls
- repeated summaries in large blocks
- unexplained internal jargon
- scattered configuration across unrelated pages

### 16.3 Empty-state behavior

If no template has been imported, the UI shall present:

- recommended presets
- copy from another facility/program
- start from minimal blank template

### 16.4 Target implementation speeds

The product should target the following user outcomes:

- import and validate a common preset in one guided sitting
- identify all publish blockers without leaving the workbench
- understand why a rule exists without separate documentation lookup
- compare draft against live in one compact view

### 16.5 Data-entry footprint rules

To preserve compactness and ease of use:

- summary strips shall stay single-row where feasible
- KPI cards shall be minimized in count and height
- repeated status blocks are prohibited
- dense tables shall prefer inline badges over multiline descriptions
- long guidance shall move to drawer or side panel
- each step shall surface only the fields relevant to that step

---

## 17. Recommended screens

### SCR-INT-CFG-001 - Intake Template Library

Browse, compare, and import presets.

### SCR-INT-CFG-002 - Program Intake Configuration Workbench

Five-step compact workbench with validation and publish controls.

### SCR-INT-CFG-003 - Rule Preview and Simulation

Test effective behavior for a sample referral.

### SCR-INT-CFG-004 - Configuration Compare

Compare source preset, current active, and working draft.

### SCR-INT-CFG-005 - Version History and Audit

Chronological history of versions, approvals, and publish actions.

### SCR-INT-CFG-006 - Reason and Lookup Administration

Advanced coded value management using `LookType` and `LookupValue`.

### SCR-INT-CFG-007 - Source Matrix

Dense source-by-program matrix showing enabled sources, minimum capture, SLA, owner, and duplicate strictness.

### SCR-INT-CFG-008 - Evidence Matrix

Dense evidence-by-stage matrix showing requirement level, satisfaction model, reviewer, expiry, and block/warn behavior.

### SCR-INT-CFG-009 - Movement Graph and Policy

Compact list/graph hybrid for stage ordering, owners, SLAs, exit gates, and waitlist/admission movement.

### SCR-INT-CFG-010 - Validation Center

Single compact place to review blockers, warnings, fixes, impacted sections, and publish readiness.

---

## 18. Release 0 implementation recommendation

Release 0 should implement:

1. facility type lock after initial confirmed save
2. separate Program Management workspace
3. preset intake template library
4. five-step guided intake configuration workbench
5. source/evidence/movement/publish rules
6. validation, approval, activation lifecycle
7. compare and preview
8. `LookType` and `LookupValue` support for intake reasons and coded lists
9. source matrix and evidence matrix views
10. validation center
11. publish package generation
12. preset drift detection foundation

Release 0 may defer:

- highly advanced rule scripting
- jurisdiction-specific visual form designers
- AI-generated configuration authoring
- full external partner portal management
- highly advanced conditional expression builders beyond guided conditions
- automatic vendor-preset merge into live customer drafts

---

## 19. Product recommendation

To keep the product configurable without making it confusing:

- use preset templates as the primary entry point
- keep the main workbench in five business-shaped steps
- bind behavior to program plus facility type
- use compact summaries, not large decorative cards
- expose advanced controls only when needed
- allow copy/derive/compare instead of forcing rebuilds

Additional conclusion after three further passes:

- configuration should be modular and bundle-based, not one flat template
- ease of use requires basic/standard/advanced modes with strong defaults
- validation must inspect not only completeness, but also cross-step coherence and runtime safety
- field coverage must explicitly account for person, family, program, payer, operational, and decision data families

Further conclusion after going one level lower:

- template internals must be modular, versioned, and drift-aware
- each source, evidence rule, and stage needs concrete operational fields
- non-applicability must be explicit, never assumed
- publish must generate a governed package, not merely flip status
- validation output must be actionable enough to drive correction directly

That is the right balance between flexibility and operational clarity.

---

## 20. Appendix A - Detailed field dictionary

This appendix defines the low-level fields required to implement intake configuration.

Field metadata conventions:

- `Type` means logical data type, not final storage technology.
- `Required when` describes configuration-time requirement.
- `Validation` describes single-field rules.
- `Cross-field relationship` describes dependency on other fields or sections.
- `Runtime impact` describes how the configured field affects live intake behavior.

### 20.1 Profile fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `facilityId` | id | always | must reference active facility in current tenant scope | must belong to selected tenant/company and authorized organization scope | defines configuration scope |
| `facilityType` | lookup | always | must be allowed facility type | controls allowed program types, presets, evidence bundles | drives baseline template compatibility |
| `facilityTypeLocked` | boolean | always | system-managed only | becomes `true` after initial confirmed facility save | prevents further facility-type edits |
| `programId` | id | always | must reference program under selected facility | program type must be compatible with facility type | defines runtime intake target |
| `programName` | string(1-150) | always | trimmed, no duplicate active program label within facility if policy requires | linked to program administration record | label shown in runtime intake |
| `programType` | lookup | always | must be compatible with facility type and selected preset | controls source, evidence, stage, and template compatibility | determines intake shape |
| `serviceSetting` | multi-lookup | always | at least one allowed setting | constrained by facility type and program type | affects visible source/evidence options |
| `operatingModel` | lookup | always | one of standard supported models | must align to preset target model if imported | influences defaults and wording |
| `intakeTemplateId` | id | always | must reference compatible preset or derived template | cannot conflict with program type/facility type matrix | binds resolved configuration baseline |
| `intakeTemplateVersion` | version | always | system-managed semantic version | must match imported or copied draft source | supports drift and compare |
| `intakeComplexityMode` | lookup | always | one of `minimal`, `standard`, `advanced` | affects visibility of optional controls | changes authoring experience only |
| `firstContactCaptureMode` | lookup | always | one of `referral-first`, `direct-admission`, `mixed` | must align with source minimum capture rules | controls first-save expectations |
| `portalMode` | lookup | always | one of `none`, `staff-assisted`, `family-self-serve`, `partner-portal` | if not `none`, at least one source must permit portal/resume | enables external completion paths |
| `resumeAllowed` | boolean | required if portal mode not `none` | boolean only | if `true`, resumable sections must be defined | controls partial case continuation |
| `familyCompletionAllowed` | boolean | required if family source or family portal used | boolean only | if `true`, family-safe sections must be identified | allows family completion links |
| `partnerCompletionAllowed` | boolean | required if partner portal used | boolean only | requires at least one partner-eligible source | allows partner completion links |
| `selfReferralAllowed` | boolean | always | boolean only | if `true`, at least one public-facing source must exist | permits self-initiated cases |
| `walkInAllowed` | boolean | always | boolean only | if `true`, at least one active walk-in source and minimal field set required | permits front-desk/referral-first flow |
| `waitlistAllowed` | boolean | always | boolean only | if `true`, waitlist movement and reasons must exist | enables waitlist placement |
| `provisionalAdmissionAllowed` | boolean | optional | boolean only | if `true`, provisional gate and outstanding evidence policy required | allows controlled early activation |
| `multiProgramRequestAllowed` | boolean | optional | boolean only | if `true`, final activation must still require one chosen program | allows one case to express multiple interests |
| `internalTransferMode` | lookup | optional | one of `same-intake`, `light-transfer-intake`, `separate-intake` | if enabled, internal-transfer source must align | controls internal transfer path |
| `timezoneForSla` | timezone | always | must be valid IANA zone | defaults from facility unless overridden | used for SLA/aging clocks |
| `businessCalendarId` | id | always | must reference active business calendar | holiday/weekend rules use this calendar | affects due dates and escalations |
| `defaultUrgency` | lookup | always | must reference active urgency lookup | can be overridden by source rules | initial urgency assignment |
| `duplicateMatchingBaseline` | lookup | always | one of approved strictness levels | source-level rules may tighten or relax if allowed | controls duplicate review defaults |
| `intakeCaseNamingFormat` | string(1-120) | optional | allowed tokens only | may reference facility code/program code/date sequence | affects case label generation |
| `caseIdentifierPrefix` | string(0-20) | optional | uppercase/alphanumeric/hyphen only by policy | must be unique enough within scope if used in final id | affects user-visible identifiers |
| `intakeSlaProfileId` | id | optional | must reference supported SLA profile | can be overridden by source or stage | seeds timing defaults |
| `admissionTargetProfileId` | id | optional | must reference active target profile | relevant for conversion/reporting only | target operational performance reporting |
| `requiredProfileSections` | multi-lookup | always | at least one section | drives visible wizard sections and validation | controls capture surface |

### 20.2 Program-specific scope fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `ageBandMin` | integer | if age-bounded program | 0-150 | must be `<= ageBandMax` | limits program applicability |
| `ageBandMax` | integer | if age-bounded program | 0-150 | must be `>= ageBandMin` | limits program applicability |
| `populationServed` | multi-lookup | optional | active lookup values only | may drive conditional evidence bundles | narrows target population |
| `capacityModel` | lookup | optional | supported capacity mode only | if waitlist enabled, capacity awareness recommended | supports waitlist/admission logic |
| `transportApplicable` | boolean | always | boolean only | if `true`, transport evidence may become required | exposes transport requirements |
| `medicationApplicable` | boolean | always | boolean only | if `true`, medication evidence may become required | exposes medication requirements |
| `serviceGeographyConstraint` | text(0-500) | if service-area based | trimmed | should align to facility region/service area | supports service fit review |
| `sharedWaitlistMode` | lookup | if waitlist allowed | one of `isolated`, `shared-by-program-group`, `shared-by-facility` | must align to program portfolio strategy | determines waitlist pool behavior |

### 20.3 Source fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `sourceId` | id | always for active source row | unique within configuration | references source preset if derived | stable source rule id |
| `sourceCode` | string(1-40) | always | unique within program draft | stable across drafts where possible | used in audit and integrations |
| `sourceStatus` | lookup | always | `draft`, `active`, `suspended`, `retired` | only `active` sources count for publish readiness | determines usability |
| `sourceCategory` | lookup | always | active lookup only | should align to source preset if imported | reporting/grouping |
| `sourceDisplayLabel` | string(1-120) | always | trimmed | should remain business-readable | visible in UI and portals |
| `sourceType` | lookup | always | one of supported source types | drives default rule suggestions | source behavior grouping |
| `sourcePresetId` | id | optional | must reference compatible preset | if set, drift compare should work | source defaults provenance |
| `displayOrder` | integer | always | >= 0 | none | ordering in UI |
| `enabled` | boolean | always | boolean only | at least one source must be enabled to publish | active source path |
| `intakeCaptureSurface` | lookup | always | `staff-form`, `public-form`, `partner-form`, `import-feed`, `phone-script` | must align with portal mode and source type | determines capture UI |
| `minimumCreateFieldSetId` | id | always if enabled | must reference defined field set | field set must be subset of available fields | first-save minimum |
| `minimumAssignFieldSetId` | id | always if enabled | must reference defined field set | cannot be less strict than create set for required semantics | ownership assignment threshold |
| `minimumFirstStageExitFieldSetId` | id | always if enabled | must reference defined field set | must align with first-contact mode | exit threshold |
| `requiredInitialDocumentSetId` | id | optional | must reference document set | if required, evidence rules must exist | initial packet requirement |
| `requiredInitialConsentSetId` | id | optional | must reference consent set | if set, corresponding evidence rules required | consent gating |
| `defaultOwnerRoleId` | id | always if enabled | active role only | must be allowed at facility/program scope | initial assignment |
| `defaultOwnerQueueId` | id | optional | active queue only | queue should support role fallback | work routing |
| `afterHoursQueueId` | id | optional | active queue only | if set, business calendar logic should support after-hours detection | after-hours routing |
| `defaultPriority` | lookup | always if enabled | active priority value | may override profile urgency | initial urgency |
| `responseSlaMinutes` | integer | optional | > 0 and within admin limits | uses timezone/business calendar | due date creation |
| `staleReferralCloseHours` | integer | optional | > 0 | if set, auto-close reason required | stale cleanup |
| `duplicateReviewMode` | lookup | always if enabled | one of supported modes | must respect baseline strictness override policy | dedupe behavior |
| `duplicateWeightingProfileId` | id | optional | active weighting profile | used only if matching engine supports weighted mode | duplicate scoring |
| `serviceSettingRestriction` | multi-lookup | optional | must be subset of program service settings | if provided, runtime source only works for subset | narrows applicability |
| `payerRestriction` | multi-id | optional | active payer references only | if provided, runtime source restricted by payer | narrows applicability |
| `allowedProgramSubset` | multi-id | optional | active sibling programs only | only allowed if multi-program model supports it | narrows runtime target options |
| `allowedLanguages` | multi-lookup | optional | active language values only | if portal mode used, localized content should exist | communication/capture language |
| `intakeScript` | text(0-2000) | optional | trimmed | shown in staff-assisted or phone flows | scripting guidance |
| `expectedReferralPacketType` | lookup | optional | active lookup only | may trigger recommended documents | source expectations |
| `attachmentRequiredAtFirstContact` | boolean | always if enabled | boolean only | if `true`, at least one accepted file type required | first-save friction |
| `acceptedFileTypes` | multi-lookup | optional | file types from allowed whitelist | if attachments allowed, cannot be empty | upload constraints |
| `maxAttachmentSizeMb` | integer | optional | > 0 and under platform limit | applies if attachments allowed | upload constraints |
| `resumeLaterAllowed` | boolean | always if enabled | boolean only | if `true`, resume sections must exist | partial completion |
| `automaticOutboundCommunicationAllowed` | boolean | optional | boolean only | if `true`, communication route/template required | notifications |
| `communicationRoute` | lookup | optional | active route only | should align to portal mode and languages | message delivery |
| `portalEligible` | boolean | always | boolean only | if `true`, capture surface must support portal | portal behavior |
| `publicIntakeAllowed` | boolean | optional | boolean only | if `true`, public-safe field set required | public access |
| `fastTrackAllowed` | boolean | optional | boolean only | if `true`, fast-track conditions must be defined | expedited intake path |
| `sourceSpecificClosureReasons` | multi-lookup | optional | active closure reasons only | may narrow global reasons | source-tailored closure |
| `sourceSpecificReopenAllowed` | boolean | optional | boolean only | if `true`, movement rules must permit reopen | reactivation path |
| `sourceConfidenceScore` | decimal(0-1) | if digital import source | 0 to 1 | optional confidence-driven review conditions | imported data trust |

### 20.4 Evidence fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `evidenceId` | id | always for evidence row | unique within configuration | stable across drafts when possible | rule identity |
| `evidenceCode` | string(1-60) | always | unique within configuration | should align to semantic field if standardized | reporting and integration |
| `evidenceCategory` | lookup | always | active category only | drives grouping | UI grouping |
| `evidenceLabel` | string(1-160) | always | trimmed | business-readable | runtime display |
| `evidenceDescription` | text(0-1000) | optional | trimmed | none | guidance |
| `applicabilityMode` | lookup | always | `always`, `conditional`, `never` | if conditional, condition set required | visibility/applicability |
| `conditionSetId` | id | required if conditional | must reference readable condition set | conditions can use source/program/payer/etc. | conditional requirement |
| `satisfactionModel` | lookup | always | one of defined models | determines required subfields | completion semantics |
| `requiredLevel` | lookup | always | `required`, `optional`, `conditional-required`, `review-only` | if blocking, stage mapping required | severity of absence |
| `blockOnMissing` | boolean | always | boolean only | if `true`, one or more stage gates required | movement block |
| `warnOnMissing` | boolean | always | boolean only | cannot be sole behavior if rule is required and blockOnMissing false unless warning-only intended | warning behavior |
| `applicableStages` | multi-lookup | always | active stages only | must include any stage where block/warn applies | stage binding |
| `lateArrivalHandling` | lookup | optional | supported policy only | relevant if post-admission deferral allowed | after-the-fact handling |
| `postAdmissionDeferralAllowed` | boolean | optional | boolean only | if `true`, provisional/admission policy must support it | allows later completion |
| `reviewerRoleId` | id | required if review needed | active role only | mandatory for reviewer-attested or blocking reviewed evidence | review ownership |
| `secondaryReviewerRoleId` | id | optional | active role only | if set, second review workflow required | co-review |
| `manualEntryAllowed` | boolean | always | boolean only | if false and no document path exists, must have derivation path | data capture method |
| `documentAllowed` | boolean | always | boolean only | if true, accepted doc source/file types should exist | upload behavior |
| `documentSetId` | id | optional | active doc set only | if satisfaction model includes document, document set required | document requirement |
| `fieldSetId` | id | optional | active field set only | if satisfaction model includes field, field set required | field requirement |
| `acceptedDocumentSources` | multi-lookup | optional | active sources only | used if documentAllowed | source of truth |
| `acceptedFreshnessDays` | integer | optional | > 0 | if set, expiry or staleness behavior required | evidence freshness |
| `expiryRule` | lookup | optional | supported expiry policy only | if expiring, re-request policy may be needed | validity window |
| `versionRequired` | boolean | optional | boolean only | if `true`, version metadata must be captured | version-specific evidence |
| `exceptionReasonTypeId` | id | optional | active lookup family only | if missing allowed by exception, reason required | exception handling |
| `appealableIfMissing` | boolean | optional | boolean only | if `true`, decision workflow should support appeal/note | appeal handling |
| `replacementSupersedesPrior` | boolean | optional | boolean only | if `true`, history retained but current pointer changes | version replacement |
| `retentionLockAfterDecision` | boolean | optional | boolean only | relevant for compliance-sensitive evidence | record integrity |
| `aiPrefillAllowed` | boolean | optional | boolean only | if `true`, extracted fields must still record provenance | AI assistance |
| `extractionOnly` | boolean | optional | boolean only | if `true`, manual field entry not allowed except exception path | extraction governance |
| `derivedFromEvidenceIds` | multi-id | optional | must reference existing evidence rules | used only for derived satisfaction model | derivation dependency |

### 20.5 Stage and movement fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `stageId` | id | always for stage row | unique within configuration | stable across versions where possible | stage identity |
| `stageCode` | string(1-40) | always | unique and stable | should not change casually after go-live | integration/reporting |
| `stageLabel` | string(1-120) | always | trimmed | business-readable | runtime display |
| `stageFamily` | lookup | always | valid standard family | used in reporting and preset behavior | lifecycle grouping |
| `displayOrder` | integer | always | >= 0 | should align to graph but graph is source of truth | sort order |
| `active` | boolean | always | boolean only | at least one starting stage and one terminal stage required | stage availability |
| `startingStage` | boolean | always | exactly one or governed small set by policy | if multiple, source conditions must disambiguate | case entry point |
| `terminalStage` | boolean | always | boolean only | terminal stages should have no normal successors | case closure |
| `ownerRoleId` | id | always for active stage | active role only | must be allowed in scope | stage ownership |
| `ownerQueueId` | id | optional | active queue only | should align to owner role | routing |
| `fallbackQueueId` | id | optional | active queue only | required if escalation without same-queue fallback | backup routing |
| `humanReviewRequired` | boolean | always | boolean only | if false, auto-move/auto-decision may be allowed | automation gating |
| `entryCriteriaId` | id | optional | valid criteria group | used if not starting stage | gate to enter |
| `exitCriteriaId` | id | optional | valid criteria group | required for non-terminal stage | gate to exit |
| `allowedPredecessorStageIds` | multi-id | always | must reference active stages | graph must remain coherent | backward/entry flow |
| `allowedSuccessorStageIds` | multi-id | required for non-terminal stage | must reference active stages | graph must remain coherent | next steps |
| `blockedSuccessorRuleSetId` | id | optional | valid rule set | if set, successor gating text required | conditional movement |
| `skipStageAllowed` | boolean | optional | boolean only | if true, predecessor/successor rules must still be coherent | step skipping |
| `backwardMovementPolicy` | lookup | always | `unrestricted`, `reason-required`, `restricted`, `prohibited` | if reason-required/restricted, reason lookups required | reverse movement |
| `reopenAllowed` | boolean | optional | boolean only | if true, terminal stage reopen path required | reopen flow |
| `reopenLimit` | integer | optional | >= 0 | relevant if reopen allowed | control churn |
| `dueDateCreationMode` | lookup | always | `on-entry`, `inherited`, `none` | if none, SLA fields may be unused | due date logic |
| `softAgingThresholdMinutes` | integer | optional | > 0 | should be < hard threshold if both set | early warning |
| `hardAgingThresholdMinutes` | integer | optional | > 0 | should be > soft threshold if both set | escalation |
| `businessClockPolicy` | lookup | always | uses business calendar semantics | should align to program/facility calendar | time calculation |
| `clockPauseOnExternalWait` | boolean | optional | boolean only | if true, external wait conditions must be defined | SLA pause |
| `clockPauseOnWaitlist` | boolean | optional | boolean only | relevant only if waitlist allowed | SLA pause |
| `clockResetOnReopen` | boolean | optional | boolean only | relevant if reopen allowed | SLA behavior |
| `mandatoryNoteOnEntry` | boolean | optional | boolean only | if true, note template may be required | documentation on entry |
| `mandatoryNoteOnExit` | boolean | optional | boolean only | if true, note template may be required | documentation on exit |
| `requiredTaskTemplateId` | id | optional | active task template only | unresolved tasks may block exit | operational tasks |
| `unresolvedTasksBlockExit` | boolean | optional | boolean only | if true, task template and runtime tasks matter | stage exit gate |
| `unresolvedCommunicationsBlockExit` | boolean | optional | boolean only | if true, communication requirement policy needed | stage exit gate |
| `warningsToleratedOnExit` | boolean | optional | boolean only | if false, warnings may be treated as blockers for that stage | strictness |
| `decisionAuthorityProfileId` | id | required if decision stage | active profile only | must define recommend/review/approve/etc. | decision control |
| `reminderCadenceId` | id | optional | active cadence only | recommended for long-lived stages | reminders |
| `escalationProfileId` | id | optional | active escalation profile only | if set, fallback owner/recipient should exist | escalation |
| `bulkActionPolicy` | lookup | optional | supported policy only | clinically reviewed decisions may restrict bulk use | bulk behavior |
| `waitlistEntryAllowed` | boolean | if waitlist allowed | boolean only | if true, waitlist reasons and criteria required | waitlist placement |
| `admissionReadyStage` | boolean | optional | boolean only | if true, activation gate required | activation readiness |
| `activationAuthorityRoleId` | id | required if admission-ready | active role only | should align to decision authority | activation approval |

### 20.6 Publish/version/audit fields

| Field | Type | Required when | Validation | Cross-field relationship | Runtime impact |
|---|---|---|---|---|---|
| `draftVersionId` | id | always | unique | references exact config state | version identity |
| `versionNumber` | version | always | semantic/incrementing per policy | only one active version per scope | audit/reporting |
| `versionState` | lookup | always | `draft`, `approved`, `active`, `retired` | transitions restricted by permission | governs lifecycle |
| `effectiveStart` | datetime | required for approval/publish | must be >= current timestamp unless immediate allowed | conflicts checked against active/future versions | activation timing |
| `effectiveEnd` | datetime | optional | must be > start | if present, future successor rules apply | retirement timing |
| `sourcePresetReference` | string | optional | points to imported preset/version | required if draft started from preset | provenance |
| `copiedFromVersionId` | id | optional | must reference prior version in authorized scope | compare/rollback lineage | provenance |
| `changeSummary` | text(1-2000) | required for approval | trimmed | should reflect diff | approver context |
| `publishNotes` | text(0-2000) | optional | trimmed | persisted in package | release notes |
| `validationSnapshotId` | id | required for approval/publish | must reference latest successful validation snapshot | snapshot cannot be stale past policy threshold | publish readiness |
| `approverUserId` | id | required for approval | active authorized user | cannot violate separation of duties if policy enabled | approval trace |
| `approverAttestation` | boolean | required for approval | must be true | if protected overrides exist, acknowledgement required | approval control |
| `activationUserId` | id | required for activation | active authorized user | can be same or different from approver by policy | activation trace |
| `rollbackCandidateVersionId` | id | optional | must reference approved/active prior version | should be compatible with current scope | rollback readiness |

---

## 21. Appendix B - Cross-field validation and relationship matrix

### 21.1 Core profile relationships

| Primary field | Related field(s) | Rule |
|---|---|---|
| `facilityType` | `programType` | program type must be allowed for selected facility type |
| `facilityTypeLocked` | `facilityType` | if locked, edits to facility type are prohibited |
| `programType` | `intakeTemplateId` | preset/template must be compatible with program type |
| `portalMode` | source rows | if portal mode not `none`, at least one source must support portal/resume |
| `walkInAllowed` | source rows | if true, at least one active walk-in source must exist |
| `waitlistAllowed` | movement stages | if true, waitlist entry logic and hold reasons are required |
| `provisionalAdmissionAllowed` | movement rules, evidence rules | if true, deferred evidence policy and activation guardrails are required |
| `firstContactCaptureMode = direct-admission` | source minimum fields, evidence blockers | minimum capture and gate rules must be stricter than referral-first mode |
| `multiProgramRequestAllowed` | source/program subset logic | runtime can request multiple programs, but activation must resolve to one final target |

### 21.2 Source-to-field relationships

| Primary field | Related field(s) | Rule |
|---|---|---|
| `enabled` | `minimumCreateFieldSetId` | every enabled source must define minimum create field set |
| `enabled` | `defaultOwnerRoleId` | every enabled source must define an initial owner role |
| `attachmentRequiredAtFirstContact` | `acceptedFileTypes` | if attachments required, allowed file types cannot be empty |
| `portalEligible` | `intakeCaptureSurface` | portal-eligible source must use portal-capable capture surface |
| `publicIntakeAllowed` | field set definitions | only public-safe fields may be exposed to public intake |
| `resumeLaterAllowed` | resumable sections | if true, at least one step/section must be resumable |
| `staleReferralCloseHours` | closure reasons | stale auto-close must have closure reason mapping |
| `payerRestriction` | payer-specific evidence/authorization | if payer restriction exists, relevant payer rules should align |
| `serviceSettingRestriction` | program service settings | restriction must be subset of program service settings |
| `fastTrackAllowed` | movement graph | expedited path must still preserve required decision authority |

### 21.3 Evidence relationships

| Primary field | Related field(s) | Rule |
|---|---|---|
| `satisfactionModel` | `fieldSetId`, `documentSetId` | required subcomponents depend on chosen satisfaction model |
| `blockOnMissing` | `applicableStages` | blocking evidence must bind to one or more stages |
| `requiredLevel` | `applicabilityMode` | conditional-required evidence must have condition set |
| `manualEntryAllowed = false` | `documentAllowed`, `derivedFromEvidenceIds`, `aiPrefillAllowed` | at least one non-manual path must exist |
| `reviewerRoleId` | `satisfactionModel` | reviewer required for reviewer-attested or reviewed blocking evidence |
| `acceptedFreshnessDays` | `expiryRule` | freshness and expiry handling must be coherent |
| `postAdmissionDeferralAllowed` | profile/admission rules | cannot defer if program forbids provisional or post-admission capture |
| `exceptionReasonTypeId` | missing evidence exception flow | if evidence may be excepted, reason catalog required |
| `derivedFromEvidenceIds` | source evidence rules | derived evidence must reference existing evidence ids and avoid cycles |
| `retentionLockAfterDecision` | stage decisions | final decisions should honor locked evidence history |

### 21.4 Stage relationships

| Primary field | Related field(s) | Rule |
|---|---|---|
| `startingStage` | all stages | at least one valid start stage must exist; policy should constrain count |
| `terminalStage` | `allowedSuccessorStageIds` | terminal stages should not have normal successors |
| `ownerRoleId` | `ownerQueueId` | queue should support owner role or fallback route |
| `hardAgingThresholdMinutes` | `softAgingThresholdMinutes` | hard threshold must exceed soft threshold if both set |
| `reopenAllowed` | `reopenLimit` | if reopen allowed, limit should be defined or explicit unlimited policy recorded |
| `backwardMovementPolicy` | backward reason lookups | reason-required/restricted policies require active reasons |
| `decisionAuthorityProfileId` | decision stages | required for eligibility/approval/denial/admission stages |
| `waitlistEntryAllowed` | `waitlistAllowed` | stage cannot allow waitlist if profile waitlist disabled |
| `admissionReadyStage` | `activationAuthorityRoleId` | admission-ready stage requires activation authority |
| `unresolvedTasksBlockExit` | `requiredTaskTemplateId` | if tasks block exit, task template or runtime tasks must exist |

### 21.5 Publish relationships

| Primary field | Related field(s) | Rule |
|---|---|---|
| `versionState = approved` | `validationSnapshotId`, `approverUserId`, `changeSummary` | all required for approval |
| `versionState = active` | `effectiveStart`, `activationUserId` | activation requires effective start and actor |
| `effectiveStart` | other versions in same scope | only one active version at a time; future overlaps controlled |
| `rollbackCandidateVersionId` | prior versions | candidate must be compatible and not corrupted/retired beyond policy |
| `sourcePresetReference` | preset library | if preset-derived, comparison/drift should be possible |

### 21.6 Non-applicability rules

Non-applicability shall be explicit for each relevant field family. The allowed reasons are:

- not applicable by care model
- not applicable by source
- not applicable by payer
- not applicable by facility/program policy
- intentionally deferred post-admission

Examples:

- school information may be not applicable for adult day, but applicable for ABA.
- transportation pickup notes may be not applicable for a non-transport residential intake.
- authorization number may be intentionally deferred post-admission only if provisional admission policy exists.

---

## 22. Appendix C - Step-by-step required field coverage

### 22.1 Step 1 Profile required field coverage

The Profile step shall explicitly configure or inherit all of the following:

- facility scope
- program scope
- facility type
- program type
- service setting
- operating model
- template id/version
- first-contact mode
- portal mode
- waitlist policy
- provisional admission policy
- walk-in policy
- self-referral policy
- timezone
- business calendar
- default urgency
- duplicate baseline

Blocking validation for Step 1:

- missing facility or program scope
- incompatible facility type/program type
- incompatible program type/template
- portal mode enabled with no portal-capable source path
- walk-in allowed with no walk-in source
- waitlist enabled with no waitlist-capable movement model

### 22.2 Step 2 Sources required field coverage

For every active source, the system shall define:

- source label
- source category
- source type
- capture surface
- create minimum field set
- assign minimum field set
- first-stage exit minimum field set
- default owner role
- priority
- duplicate mode
- closure policy

Conditional source fields:

- after-hours queue when after-hours handling exists
- communication route when auto outbound messaging exists
- file types when attachments are accepted
- consent set when source requires source-specific consent
- stale close rule when stale auto-close exists

Blocking validation for Step 2:

- enabled source with no owner role
- enabled source with no create minimum fields
- portal source with non-portal capture surface
- public source exposing unsafe fields
- attachment-required source with no accepted file types
- source-specific consent requirement with no matching evidence rule

### 22.3 Step 3 Evidence required field coverage

Every active evidence rule shall define:

- label
- category
- applicability mode
- satisfaction model
- requirement level
- applicable stages
- review path if reviewed
- source of completion: fields, docs, or both
- block/warn behavior

Conditional evidence fields:

- condition set when applicability is conditional
- field set when satisfaction model includes fields
- document set when satisfaction model includes documents
- derivation sources when satisfaction model is derived
- freshness/expiry when time sensitivity exists
- exception reasons when exceptions are permitted

Blocking validation for Step 3:

- blocking evidence with no stage mapping
- field-based evidence with no field set
- document-based evidence with no document set
- reviewed evidence with no reviewer role
- derived evidence with invalid or cyclical source references

### 22.4 Step 4 Movement required field coverage

Every active stage shall define:

- stage label/code/family
- owner role
- predecessor/successor relationships
- backward movement policy
- due date or clock policy
- exit criteria

Conditional movement fields:

- decision authority for review/decision stages
- waitlist rules where waitlist can be entered
- activation authority for admission-ready stage
- escalation profile where hard aging exists
- reminder cadence where stage can remain open

Blocking validation for Step 4:

- no valid starting stage
- no valid terminal stage
- stage with no owner role
- non-terminal stage with no successor
- stage can be entered but not exited
- admission-ready stage with no activation authority
- waitlist-enabled profile with no waitlist-capable stage

### 22.5 Step 5 Publish required field coverage

Before approval/publish, the system shall verify:

- latest validation snapshot exists
- no blocking validation issues remain
- approver and activation permissions exist
- change summary exists
- effective date exists
- runtime lookups are active
- protected override acknowledgements are captured
- compare against live is available

Blocking validation for Step 5:

- stale validation snapshot
- inactive reason lookup referenced by active rule
- overlapping effective dates
- missing approver/activation authority
- unresolved protected-rule conflict

---

## 23. Appendix D - Detailed runtime field families for intake case capture

This appendix connects configuration to runtime capture so configuration authors know what they are actually governing.

### 23.1 Person identity fields

- legal first name
- legal middle name
- legal last name
- suffix
- preferred name
- date of birth
- sex assigned at birth where required by policy
- gender identity where policy supports it
- language
- interpreter needed flag
- primary phone
- alternate phone
- email
- mailing address
- service address

Configuration relationship:

- source minimum field sets choose which of these are required at first contact
- evidence field sets determine what must be completed before later movement
- duplicate rules often reference legal name, DOB, phone, payer id, or address

### 23.2 Family, guardian, and legal fields

- guardian name
- guardian relationship
- power of attorney flag
- authorized representative flag
- emergency contact name
- emergency contact relationship
- emergency contact phone
- consent signer
- consent received date

Configuration relationship:

- family-completion modes require safe exposure of these fields
- legal-consent evidence rules may block admission if these remain missing

### 23.3 Program/request fields

- requested program
- requested setting
- requested start date
- alternate start date flexibility
- schedule preference
- location preference
- internal transfer source program

Configuration relationship:

- Profile and Source steps decide whether these are first-contact minimums
- waitlist logic uses these heavily

### 23.4 Clinical/support fields

- diagnosis summary
- diagnostic report received
- ADL/IADL summary
- cognitive diagnosis or concern
- behavioral concern summary
- medication summary
- allergy/dietary summary
- fall risk
- wandering risk
- school information
- existing therapies
- caregiver burden note

Configuration relationship:

- facility/program type decides applicability
- Evidence step decides whether fields, documents, or both satisfy the requirement

### 23.5 Financial/payer/authorization fields

- payer name
- member id
- subscriber id
- authorization required flag
- authorization number
- authorization effective start
- authorization effective end
- payer verification status

Configuration relationship:

- Source restrictions may limit accepted payer sets
- Evidence and Movement steps determine whether payer readiness blocks admission or only warns

### 23.6 Operational readiness fields

- transportation needed
- pickup address
- drop-off address
- pickup notes
- service access notes
- operating hours preference
- geography/travel note
- staffing feasibility note

Configuration relationship:

- home care, adult day, and transport-sensitive programs rely on these for movement decisions

### 23.7 Decision and closure fields

- eligibility outcome
- review note
- denial reason
- closure reason
- waitlist hold reason
- reopen reason
- override reason

Configuration relationship:

- these must be backed by active `LookType`/`LookupValue` families
- decision authority and movement rules determine who may set them

---

## 24. Appendix E - Template preset composition by care model

### 24.1 Adult Day preset minimum composition

Profile bundle:

- referral-first by default
- walk-in allowed
- family completion optional
- waitlist allowed

Source bundle:

- family
- physician/clinic
- hospital/rehab
- walk-in
- web inquiry

Evidence bundle minimum:

- demographics
- emergency contact
- caregiver/legal contact
- payer/payment readiness
- ADL/IADL summary
- medication summary
- transportation details

Movement bundle minimum:

- New
- Screening
- Evidence collection
- Transportation review
- Admission ready
- Enrolled
- Closed

### 24.2 Home Care preset minimum composition

Profile bundle:

- referral-first or mixed by default
- service-area aware
- waitlist optional by customer policy

Source bundle:

- family
- hospital discharge
- payer/case manager
- walk-in
- web inquiry

Evidence bundle minimum:

- identity
- service address
- service access instructions
- payer
- authorization if required
- caregiver/availability context
- travel/geography notes

Movement bundle minimum:

- New
- Screening
- Evidence collection
- Eligibility review
- Authorization readiness
- Admission ready
- Enrolled
- Closed

### 24.3 ABA preset minimum composition

Profile bundle:

- referral-first by default
- family or partner completion optional
- waitlist allowed

Source bundle:

- family
- physician/diagnostician
- school
- payer/case manager

Evidence bundle minimum:

- demographics
- parent/guardian
- diagnostic report
- requested ABA setting
- school information
- existing therapies
- authorization/insurance readiness

Movement bundle minimum:

- New
- Diagnostic review
- Assessment scheduling
- Eligibility review
- Authorization readiness
- Staffing feasibility
- Admission ready
- Enrolled
- Closed

These appendices are intended to eliminate loose ends during implementation.
