# Unified Care Operations Platform
## Three Companies and Extensive Synthetic Dummy Data

**Purpose:** Define deterministic, realistic, fully fictional seed data for the Angular prototype.  
**Safety:** All people, addresses, identifiers, email domains, phone numbers, payer numbers, prescriptions, claims, and events are synthetic. Use `.example` domains and reserved `555` phone numbers. Do not use real patient or employee data.

---

## 1. Seed Strategy

### 1.1 Fixed demo clock

Use a mock clock with default demo date/time:

```text
2026-07-23 08:00:00 America/New_York
```

Dates are generated relative to the mock clock so the prototype consistently contains:

- Today’s work
- Past completed records
- Upcoming services
- Expiring authorizations/credentials
- Overdue drafts
- Historical incidents
- Active CAPA
- Claims in multiple states

### 1.2 Deterministic generation

Use a fixed random seed such as `CARE-DEMO-2026-07-23`.

IDs shall be readable and stable:

```text
org-bpbhg
facility-bp-north
fp-bp-north-aba
person-bp-client-0001
user-maria-lopez
route-sun-trenton-am-a-20260723
```

### 1.3 Data distribution

Each major entity type shall include:

- Normal/healthy records
- Warning records
- Urgent records
- Critical records where appropriate
- Draft/incomplete records
- Historical/archived records
- Empty-state scenarios for selected facility/context
- Integration failure states
- Offline/local-only states

---

### 1.4 Simplified company/facility structure

The synthetic data shall follow the visible structure `Tenant/Company → Facilities`. Each facility directly stores its owning organization, facility type, and enabled programs. Organizations are maintained as supporting legal entities and do not sit between the company and facility in normal navigation.

## 2. Company One — BrightPath Behavioral Health Group

### 2.1 Profile

```text
Tenant: BrightPath Behavioral Health Group
Code: BPBHG
Industry focus: ABA
Ownership: BrightPath Holdings LLC
Operating model: Multi-location ABA provider with centralized intake and billing
Customization template: Multi-location ABA Provider
Capabilities:
- ABA clinic services
- Home/community ABA
- Parent training
- Central intake
- Central billing
- Family portal
- Premium AI voice enabled for clinicians
- Advanced analytics enabled
- Transportation not generally provided
```

### 2.2 Organization

**BrightPath Behavioral Health Services LLC**  
Fictional address: 200 Innovation Way, Princeton, NJ 08540  
Phone: +1 609-555-0100  
Email: operations@brightpath.example

### 2.3 Facilities and enabled programs

#### Facility BP-01 — BrightPath North Brunswick Clinic

- Organization: BrightPath Behavioral Health Services LLC
- Facility type: ABA clinic
- Fictional address: 410 Cedar Technology Drive, North Brunswick, NJ 08902
- Capacity: 52 concurrent clients
- Programs: Clinic ABA, Parent Training
- Operating hours: Mon–Fri 7:30 AM–7:00 PM; Sat 8:00 AM–2:00 PM
- Rooms: 18 therapy rooms, 3 group rooms, 2 parent-training rooms

#### Facility BP-02 — BrightPath Princeton Clinic

- Organization: BrightPath Behavioral Health Services LLC
- Facility type: ABA clinic and assessment center
- Fictional address: 125 Mercer Research Lane, Princeton, NJ 08540
- Capacity: 38 concurrent clients
- Programs: Clinic ABA, Assessment, Parent Training
- Operating hours: Mon–Fri 8:00 AM–6:30 PM
- Rooms: 14 therapy, 2 assessment, 2 group

#### Facility BP-03 — BrightPath Newark Clinic

- Organization: BrightPath Behavioral Health Services LLC
- Facility type: ABA clinic
- Fictional address: 77 University Commerce Plaza, Newark, NJ 07102
- Capacity: 46 concurrent clients
- Programs: Clinic ABA, Parent Training
- Operating hours: Mon–Fri 7:00 AM–7:30 PM; Sat 8:00 AM–3:00 PM
- Rooms: 16 therapy, 3 group, 1 sensory

#### Facility BP-04 — BrightPath Central Home & Community Services

- Organization: BrightPath Behavioral Health Services LLC
- Facility type: Home/community service-area facility
- Service area: Mercer, Middlesex, Essex, and Union counties
- Programs: Home ABA, School ABA, Community ABA
- Capacity: 70 active concurrent home/community cases
- No physical therapy rooms
- Central coordination office uses organization address

### 2.4 Company service catalog

- 97151 behavior identification assessment
- 97153 adaptive behavior treatment by technician
- 97155 protocol modification by qualified professional
- 97156 family adaptive behavior treatment guidance
- Group service demonstration records
- Nonbillable care coordination

### 2.5 Seed counts

| Entity | Count |
|---|---:|
| Active clients | 118 |
| Historical/discharged clients | 22 |
| Family/guardian people | 196 |
| Employees/contractors | 91 |
| BCBAs | 16 |
| RBTs | 58 |
| Intake/billing/admin | 17 |
| Open intake cases | 37 |
| Waitlisted cases | 19 |
| Assessments | 96 |
| Active treatment plans | 112 |
| ABA programs | 1,240 |
| ABA targets | 4,900 |
| ABA data points | 18,000 |
| Scheduled services in demo 30-day window | 2,350 |
| Service deliveries/history | 4,800 |
| Authorizations | 148 |
| Claims | 630 |
| Denials | 58 |
| Incidents | 31 |
| CAPAs | 8 |
| Documents | 840 |
| Secure message threads | 210 |
| Notifications/work items | 520 |

### 2.6 Representative clients

#### Emily Carter — Client BP-0001

- Age: 8
- Program: North Brunswick Clinic ABA
- Guardian: Elaine Carter (mother; clinical, scheduling, signature, and billing access)
- Secondary family: Robert Carter (father; scheduling and transportation only)
- Payer: Garden State Family Health (fictional commercial)
- Active authorization: 480 units 97153, 48 units 97155, 24 units 97156
- Authorization ends: 2026-08-31
- Treatment plan review due: 2026-08-10
- RBT: Sarah Nguyen
- BCBA: Dr. Maya Patel
- Seeded states:
  - Today’s 9:00 AM session complete
  - Session note draft pending
  - 42 of 60 weekly units projected
  - One protocol change awaiting RBT acknowledgment
  - Family training scheduled next week

#### Noah Carter — Client BP-0047

- Age: 13
- Program: Edison Home and Community ABA
- Relationship: Elaine Carter (mother; scheduling, transportation, and secure-message access only)
- Financial guarantor: Robert Carter
- Treatment-plan signature authority: Court-appointed representative maintained separately; Elaine cannot sign
- Payer: New Jersey Community Medicaid Demo Plan
- Seeded states:
  - Contracted school-to-clinic transportation scheduled for tomorrow
  - Transportation ETA available to Elaine
  - One schedule-confirmation reminder awaiting response
  - Billing and detailed treatment-plan tabs hidden for Elaine
  - Secure message thread about alternate pickup location

#### Jason Morris — Client BP-0002

- Age: 11
- Program: Newark Clinic
- Guardian: Danielle Morris
- Payer: New Jersey Community Medicaid Demo Plan
- Seeded states:
  - Today’s session uncovered due to RBT callout
  - Authorization has 18 units remaining and 7 future sessions affected
  - Renewal workflow has not started
  - Appears as urgent My Work item for clinical director, scheduler, and biller but deduplicated per user

#### Sofia Alvarez — Client BP-0003

- Age: 5
- Program: Princeton Assessment Center, then home/community
- Intake stage: Assessment scheduled
- Spanish preferred for family communication
- Missing diagnostic report
- Family uploaded insurance card; document scanning complete
- AI extraction draft exists with payer/member data awaiting confirmation

#### Noah Williams — Client BP-0004

- Age: 14
- Program: Central Home & Community
- Seeded states:
  - Home session scheduled today
  - RBT offline note pending sync
  - EVV location captured as community and requires explanation
  - No safety incident; legitimate school/community service context

#### Mia Shah — Client BP-0005

- Age: 9
- Program: North Brunswick
- Seeded states:
  - Plan signed
  - Authorization healthy
  - Several mastered targets
  - Used as healthy comparison in graphs/dashboard

### 2.7 Representative ABA staff

#### Dr. Maya Patel

- Roles: BCBA, Clinical Director, Treatment Plan Approver, Supervision Manager
- Scopes: All BrightPath facilities and enabled programs
- Cannot approve a plan version she signed as the family proxy/test persona; SoD demonstration only where relevant
- Work items: 4 plan approvals, 2 protocol reviews, 1 supervision gap

#### Sarah Nguyen

- Roles: RBT
- Scope: North Brunswick and Princeton assigned clients only
- Credentials: RBT verified, CPR expires in 45 days
- Mobile first
- Draft note for Emily Carter
- One local-only offline session note scenario

#### Kevin Brooks

- Roles: RBT, Temporary Scheduling Assistant for North Brunswick mornings
- Demonstrates multi-role navigation but limited schedule edit scope

#### Angela Reed

- Roles: Central Biller, Authorization Specialist
- Scope: All BrightPath facilities
- Sees required service evidence but not unrestricted clinical narrative

### 2.8 ABA-specific seeded exceptions

- 6 uncovered sessions
- 9 authorizations expiring in 30 days
- 14 overdue/draft notes
- 3 rejected EVV events
- 2 credential warnings affecting future schedules
- 1 claim batch processing
- 5 denials needing appeal
- 1 AI-generated appeal draft
- 1 critical integration failure intentionally disabled by default scenario

---

## 3. Company Two — Sunrise Community Care Network

### 3.1 Profile

```text
Tenant: Sunrise Community Care Network
Code: SCCN
Industry focus: Adult Day, Memory Support, Home Care, Transportation
Ownership: Sunrise Community Services Foundation (nonprofit)
Operating model: Multi-service aging and community-care network
Customization template: Adult Day with Transportation, Medication, Meals, and Home Care
Capabilities:
- Adult day services
- Memory support
- Home care/personal care
- Organization-operated transportation
- Contracted overflow transportation
- Medication administration
- Meals and activities
- Family portal
- Central billing and compliance
- Premium AI voice for managers and nurses
```

### 3.2 Organization

**Sunrise Community Care Network Inc.**  
Fictional address: 800 Community Commons Avenue, Trenton, NJ 08608  
Phone: +1 609-555-0200  
Email: hello@sunrisecare.example

### 3.3 Facilities and enabled programs

#### Facility SUN-01 — Sunrise Trenton Adult Day Center

- Organization: Sunrise Community Care Network Inc.
- Facility type: Adult day center
- Fictional address: 85 Riverstone Avenue, Trenton, NJ 08608
- Capacity: 92 participants
- Programs: Adult Day, Memory Support, Transportation, Medication, Meals
- 6 activity rooms, dining hall, nurse station, quiet room

#### Facility SUN-02 — Sunrise Hamilton Day & Memory Center

- Organization: Sunrise Community Care Network Inc.
- Facility type: Adult day and specialized memory-support center
- Fictional address: 1440 Garden Circle, Hamilton, NJ 08619
- Capacity: 68 participants
- Programs: Adult Day, Memory Support, Transportation, Medication, Meals
- Secure memory-support wing and sensory garden

#### Facility SUN-03 — Sunrise Princeton Community Day Program

- Organization: Sunrise Community Care Network Inc.
- Facility type: Adult day/community wellness
- Fictional address: 33 Orchard Learning Road, Princeton, NJ 08540
- Capacity: 44 participants
- Programs: Adult Day, Senior Wellness, Respite Day
- Transportation partially provided

#### Facility SUN-04 — Sunrise Home & Personal Care Services

- Organization: Sunrise Community Care Network Inc.
- Facility type: Home/community service-area facility
- Programs: Home Care, Personal Care, Respite, Dementia Home Support
- Service area: Mercer and Middlesex counties
- Capacity: 120 active cases

#### Facility SUN-05 — Sunrise Transportation and Fleet Depot

- Organization: Sunrise Community Care Network Inc.
- Facility type: Transportation depot/shared fleet
- Fictional address: 12 Transit Park Drive, Hamilton, NJ 08610
- Programs: Internal Transportation, Fleet, Dispatch
- Serves SUN-01, SUN-02, SUN-03, and selected home-care appointments

### 3.4 Seed counts

| Entity | Count |
|---|---:|
| Active adult-day/memory participants | 171 |
| Active home-care clients | 78 |
| Historical participants | 36 |
| Family/guardian people | 318 |
| Employees | 143 |
| Drivers/aides | 22 |
| Nurses/medication-authorized staff | 12 |
| Direct-care/activity staff | 72 |
| Home caregivers | 25 |
| Admin/intake/billing/compliance | 12 |
| Vehicles | 18 |
| Route templates | 16 |
| Route runs in 30-day window | 620 |
| Passenger assignments | 4,900 |
| Active medication orders | 420 |
| Medication administrations in 30-day window | 9,800 |
| Activities | 540 |
| Meal records | 5,700 |
| Scheduled home visits | 1,250 |
| Authorizations | 210 |
| Claims/invoices | 710 |
| Incidents | 67 |
| CAPAs | 13 |
| Partner relationships | 14 |
| Documents | 1,050 |
| Family message threads | 380 |
| Notifications/work items | 730 |

### 3.5 Representative participants

#### John Smith — Participant SUN-0001

- Age: 79
- Program: Trenton Adult Day + Memory Support
- Family: daughter Priya Smith (health/schedule/transport authority), son Mark Smith (billing only)
- Risks: moderate fall risk, wandering risk, one-person transfer assistance
- Transportation: Route 3 morning and return
- Medications: 10:00 AM scheduled medication
- Seeded today:
  - Boarded Route 3 at 8:42 AM
  - Arrived 9:06 AM
  - Ate 100% breakfast
  - Refused 10:00 AM medication
  - Voice-created medication incident draft missing injury/medical follow-up confirmation
  - Family update draft awaiting nurse review

#### Mary Johnson — Participant SUN-0002

- Age: 84
- Program: Hamilton Memory Support
- Risks: high elopement risk, dietary texture requirement
- Seeded today:
  - Increased confusion after 2:00 PM in prior three days
  - Overnight analytics suggests baseline review
  - Recommendation is medium confidence and not a diagnosis
  - Care conference scheduled

#### Robert Lee — Participant SUN-0003

- Age: 72
- Program: Princeton Community Day
- Transportation: Family drop-off, vendor return trip
- Seeded state:
  - Authorized pickup person expired yesterday
  - Return handoff requires guardian confirmation

#### Linda Green — Home Care Client SUN-HC-0001

- Age: 76
- Program: Home Care
- Seeded state:
  - Caregiver late 28 minutes
  - EVV captured offline
  - Family reminder sent
  - Visit note local-only awaiting sync

#### George Martin — Participant SUN-0004

- Age: 68
- Program: Trenton Adult Day
- Healthy routine record used for normal-state screens

### 3.6 Representative staff and multi-role user

#### Maria Lopez

- Roles:
  - Center Administrator — SUN-01
  - Intake Coordinator — SUN-01 and SUN-02
  - Transportation Dispatcher — SUN-01/SUN-05 morning operations
  - Compliance Reviewer — All Sunrise facilities
  - Billing Viewer — Adult Day programs
- My Work seeded items:
  - Route B missing driver
  - Serious incident awaiting review
  - Three intake reviews
  - Five note approvals
  - One CAPA action
  - Four billing exceptions
- Must receive one alert per issue despite multiple routing roles.

#### Nurse Karen Douglas

- Roles: Nurse, Medication Reviewer, Incident Clinical Reviewer
- Scope: SUN-01 and SUN-02
- Medication refusal review and pharmacy discrepancy

#### Luis Ramirez

- Roles: Driver
- Scope: Assigned route runs only
- Route 3 today
- Credentials healthy; defensive-driving renewal due in 55 days

#### Olivia Grant

- Roles: Home Care Coordinator, Scheduler
- Sunrise Home & Personal Care facility only

### 3.7 Fleet seed

Vehicle examples:

- SUN-VAN-01: 10 seats, 2 wheelchair positions, available
- SUN-VAN-02: 8 seats, 3 wheelchair positions, assigned Route 3
- SUN-VAN-03: 12 seats, lift inspection expires in 12 days
- SUN-VAN-04: Out of service due to brake maintenance
- SUN-CAR-01: Individual appointment vehicle

Seed one route capacity conflict and one unavailable vehicle replacement scenario.

### 3.8 Activities and meals

Create activities such as:

- Morning Movement
- Memory Café
- Garden Club
- Music and Reminiscence
- Community Shopping
- Chair Yoga
- Art Studio
- Caregiver Education

Meal data includes allergies, diabetic plan, texture-modified diet, vegetarian preference, intake percentage, hydration amount, substitution, and refusal.

### 3.9 Sunrise partner seed

- CareRx Demo Pharmacy — primary pharmacy
- Reliable Mobility Transport — contracted overflow transportation
- Mercer Meal Services — meal vendor
- HealthEquip Demo Supply — equipment supplier
- Garden State Claims Clearinghouse — mock integration

Seed named partner users:

#### David Chen — CareRx Demo Pharmacy

- Partner role: Pharmacy Fulfillment Coordinator
- Customer relationship: Sunrise only
- Seeded work: one refill request awaiting acceptance, one delivery in progress, one quantity-discrepancy clarification
- Access: assigned pharmacy transactions, delivery details, and contextual secure messages only

#### Nina Foster — Reliable Mobility Transport

- Partner role: Transportation Dispatcher
- Customer relationship: Sunrise only
- Seeded work: two offered trips, one accepted wheelchair-accessible trip, one driver reassignment, one delay communication
- Access: assigned vendor trips, minimum-necessary rider requirements, driver/vehicle updates, and contextual secure messages only

### 3.10 Seeded exceptions

- 1 route missing driver
- 1 route vehicle out of service
- 3 late routes
- 2 unauthorized/uncertain handoff cases
- 1 medication refusal incident draft
- 1 pharmacy delivery quantity discrepancy
- 7 overdue family forms
- 4 home-care EVV exceptions
- 6 expiring credentials
- 3 authorizations at risk
- 1 failed push requiring SMS fallback
- 1 Backblaze unavailable document queued scenario

---

## 4. Company Three — Horizon Ability & Living Services

### 4.1 Profile

```text
Tenant: Horizon Ability & Living Services
Code: HALS
Industry focus: IDD/HCBS, Residential, Supported Employment, Transportation
Ownership: Horizon Community Living Association
Operating model: Multi-program IDD provider with day, residential, and community services
Customization template: IDD Day, Residential, Community, and Supported Employment
Capabilities:
- Day habilitation
- Community habilitation
- Group homes
- Supported employment
- Respite
- Medication administration
- Participant personal funds
- Shared transportation
- Guardian/family portal
- Central compliance and quality
```

### 4.2 Organization

**Horizon Ability & Living Services Inc.**  
Fictional address: 500 Independence Commons, Edison, NJ 08817  
Phone: +1 732-555-0300  
Email: support@horizonability.example

### 4.3 Facilities and enabled programs

#### Facility HOR-01 — Horizon Edison Day Habilitation Center

- Organization: Horizon Ability & Living Services Inc.
- Facility type: Day habilitation center
- Fictional address: 500 Independence Commons, Edison, NJ 08817
- Capacity: 86 individuals
- Programs: Day Habilitation, Community Participation, Respite Day
- Transportation and meals enabled

#### Facility HOR-02 — Horizon New Brunswick Employment & Community Hub

- Organization: Horizon Ability & Living Services Inc.
- Facility type: Supported employment/community hub
- Fictional address: 61 Commerce Learning Street, New Brunswick, NJ 08901
- Capacity: 50 active participants
- Programs: Supported Employment, Job Coaching, Community Habilitation

#### Facility HOR-03 — Maple Grove Residence

- Organization: Horizon Ability & Living Services Inc.
- Facility type: Six-bed group home
- Fictional address: 14 Maple Grove Court, Edison, NJ 08820
- Programs: Residential Habilitation, Medication, Community Access

#### Facility HOR-04 — Riverbend Residence

- Organization: Horizon Ability & Living Services Inc.
- Facility type: Eight-bed group home
- Fictional address: 92 Riverbend Terrace, Piscataway, NJ 08854
- Programs: Residential Habilitation, Medication, Behavioral Supports

#### Facility HOR-05 — Oakview Supported Living & Transport Hub

- Organization: Horizon Ability & Living Services Inc.
- Facility type: Supported living office and transportation hub
- Fictional address: 230 Oakview Parkway, Woodbridge, NJ 07095
- Programs: Supported Living, Respite, Shared Transportation, On-Call Support

### 4.4 Seed counts

| Entity | Count |
|---|---:|
| Active individuals | 126 |
| Residential individuals | 14 |
| Historical/discharged | 29 |
| Guardians/family/representatives | 184 |
| Employees/contractors | 107 |
| DSPs | 67 |
| Residential managers | 5 |
| Employment/job coaches | 12 |
| Nurses/med-authorized | 8 |
| Drivers | 9 |
| Admin/compliance/billing | 6 |
| Active ISPs/plans | 122 |
| Outcomes/goals | 780 |
| Community service deliveries | 2,200 |
| Residential shifts in 30-day window | 420 |
| Personal-funds accounts | 14 |
| Personal-funds transactions | 310 |
| Vehicles | 9 |
| Route runs | 330 |
| Medication orders | 112 |
| Administrations | 5,600 |
| Authorizations | 136 |
| Claims/invoices | 490 |
| Incidents | 82 |
| CAPAs | 17 |
| Complaints | 22 |
| Documents | 920 |
| Secure threads | 260 |
| Notifications/work items | 610 |

### 4.5 Representative individuals

#### Daniel Foster — Individual HOR-0001

- Age: 27
- Programs: Edison Day Habilitation + Riverbend Residence
- Guardian: Michael Foster (legal guardian; plan/signature/health access)
- Goals: Community shopping independence, meal preparation, communication choice
- Risks: Seizure precautions, behavioral support plan
- Seeded states:
  - Today’s day-hab transport complete
  - Community activity documentation draft
  - Residential shift needs handoff acknowledgment
  - Authorization healthy

#### Aisha Rahman — Individual HOR-0002

- Age: 32
- Programs: Supported Employment + Supported Living
- Self-directed participant access plus sister as authorized support
- Seeded states:
  - Job coaching visit scheduled
  - Mileage claim draft
  - Employment goal progressing
  - Family access limited; participant controls most disclosure

#### Marcus Hill — Individual HOR-0003

- Age: 41
- Programs: Edison Day Hab + Maple Grove Residence
- Seeded states:
  - Personal-funds purchase $34.72 with receipt
  - Transaction creator is Tanya Brooks and cannot reconcile it
  - Reconciliation task assigned to house manager

#### Olivia Chen — Individual HOR-0004

- Age: 23
- Programs: Community Habilitation
- Seeded states:
  - Offline mobile service note conflict between DSP and coordinator
  - Guided conflict resolution scenario

#### Thomas Reed — Individual HOR-0005

- Age: 54
- Programs: Riverbend Residence
- Seeded states:
  - Medication administration omission under investigation
  - CAPA linked to shift communication process

### 4.6 Representative staff

#### James Carter

- Roles:
  - IDD Program Director — HOR-01/HOR-02
  - Residential Oversight Viewer — HOR-03/HOR-04
  - Incident Triage — all Horizon programs
  - Compliance Action Owner — selected CAPAs
- My Work: open incidents, staffing gap, guardian message, authorization renewal, CAPA action.

#### Tanya Brooks

- Roles: DSP — Maple Grove Residence and community services
- Mobile/offline user
- Cannot see billing or broad clinical data
- Personal-funds SoD scenario

#### Robert Fields

- Roles: Riverbend House Manager, Medication Reviewer, Scheduler
- Multi-role but facility-scoped

#### Jennifer Kim

- Roles: Supported Employment Coordinator, Job Coach Supervisor
- HOR-02 only

### 4.7 Residential seed

For each residence create:

- Resident roster
- Bedroom assignment
- Four weeks of shifts
- Shift responsibilities
- Medication pass schedule
- Household tasks
- Meal plan
- Vehicle use
- Visitor/outing records
- Personal-funds ledger
- Handoff records
- Open maintenance/equipment tasks

### 4.8 IDD outcomes and services

Goal categories:

- Communication
- Community access
- Employment
- Daily living
- Health/safety
- Self-advocacy
- Social relationships
- Transportation training
- Money management

Service records include direct support level, participant choice, assistance, outcome evidence, refusal, and meaningful progress—not only proof of attendance.

### 4.9 Horizon partners

- CommunityWork Demo Employers Network
- MetroAccess Demo Transportation
- AbilityCare Demo Pharmacy
- StaffingBridge Demo Agency
- AdaptiveTech Demo Equipment

### 4.10 Seeded exceptions

- 1 medication omission investigation
- 1 open abuse/neglect allegation training scenario marked restricted
- 2 personal-funds reconciliation exceptions
- 3 residential shift handoff gaps
- 1 vehicle inspection expiring
- 5 DSP credentials nearing expiry
- 4 authorization renewals
- 2 partner staffing assignment rejections
- 1 CAPA effectiveness review due
- 1 offline synchronization conflict

---

## 5. Cross-Organization Demo Personas

### 5.1 Raj Mehta — Development Demo Navigator (Prototype Only)

Purpose:

- Provide one convenient prototype login that can explicitly switch among the three seeded tenant memberships for product tours.
- Demonstrate tenant-context switching without implying that unrelated tenants share ownership or production authorization.

Access within the currently selected tenant:

- Organization configuration
- Template preview/publish
- Analytics
- Users/roles
- Operations health

Restrictions:

- The UI shall display `DEMO ONLY — NOT A PRODUCTION ROLE`.
- Switching tenants shall clear tenant-scoped state and re-evaluate the selected tenant membership.
- Raj has no standing production-style cross-tenant authority.
- Highly restricted incident narrative still requires explicit compliance access within the selected tenant.

### 5.2 Cross-organization support scenario

Provide a development-only support persona that can view configuration, versions, health, and anonymized logs but not participant content. Expanded access requires a simulated customer approval action and creates an audit event.

---

## 6. Role Bundles to Seed

### 6.1 Platform/enterprise

- Company Owner / Administrator
- Platform Administrator
- Corporate Compliance
- Central Billing
- Configuration Administrator
- Read-only Executive Analyst

### 6.2 ABA

- ABA Owner/Administrator
- Clinical Director
- BCBA
- RBT
- Intake/Scheduling
- Authorization Specialist
- Parent/Guardian

### 6.3 Adult Day/Memory/Home Care

- Center Administrator
- Program Director
- Daily Operations
- Nurse/Medication
- Activity Coordinator
- Transportation Dispatcher
- Driver
- Home Care Coordinator
- Caregiver
- Billing Reviewer
- Family/Guardian

### 6.4 IDD/Residential

- IDD Program Director
- House Manager
- DSP
- Job Coach
- Medication Reviewer
- Personal Funds Reconciler
- Incident Investigator
- Guardian

### 6.5 Partner

- Partner Administrator
- Pharmacy Coordinator
- Pharmacy Delivery User
- Transportation Dispatcher
- Partner Driver
- Partner Billing Contact
- Partner Compliance Contact

---

## 7. Payers and Funding Sources

Create at least 12 fictional payers/funding sources:

- Garden State Family Health
- New Jersey Community Medicaid Demo Plan
- Unity Behavioral Benefits
- Mercer County Community Supports
- Horizon Waiver Services Demo
- SeniorCare Day Services Contract
- Sunrise Private Pay
- Community Living Waiver Demo
- Supported Employment Grant Demo
- Home Independence Managed Care
- BrightPath Private Pay
- Residential Services Contract Demo

Each payer shall have:

- Payer type
- Contact
- Service mappings
- Authorization rules
- Provider enrollment flags
- Filing deadlines
- Mock denial behavior
- Effective dates

---

## 8. Services

Seed at least 35 service definitions across editions.

### 8.1 ABA

- Assessment
- Direct technician treatment
- Protocol modification
- Parent training
- Group ABA demonstration
- Nonbillable coordination

### 8.2 Adult day/memory

- Adult day full day
- Adult day partial day
- Memory support full day
- Respite day
- Medication administration add-on
- Meal service
- One-way transportation
- Round-trip transportation

### 8.3 IDD/HCBS

- Day habilitation
- Community habilitation
- Individual supports
- Residential daily service
- Respite hourly
- Supported employment/job coaching
- Community participation group
- Transportation

### 8.4 Home care

- Personal care hourly
- Homemaker
- Companion
- Dementia home support
- In-home respite
- Medical appointment escort

Each service has unit type, documentation requirement, setting, credentials, authorization requirement, and billing mapping.

---

## 9. Documents

Seed all major document categories:

- Diagnostic report
- Insurance card
- Authorization letter
- Plan/treatment plan
- Assessment
- Consent
- Guardianship/court document
- Advance directive
- Medication order
- Pharmacy delivery slip
- Incident evidence photo
- Witness statement
- CAPA evidence
- Employee license/certification
- Driver license/MVR
- Vehicle registration/insurance/inspection
- Partner contract/BAA/insurance
- Invoice/remittance
- Policy/training material

Statuses:

- Available
- Expiring
- Draft metadata
- Uploading
- Scanning
- Rejected malware test
- Storage unavailable/pending
- Legal hold
- Superseded version

---

## 10. Notification and Reminder Seed

Create notifications covering:

- Informational workflow completion
- Routine note review
- Important authorization expiry
- Urgent uncovered session
- Critical participant missing training scenario
- Route delay
- Credential expiration
- Medication refusal
- CAPA action due
- Document signature
- Family appointment reminder
- Transportation ETA
- Pharmacy clarification
- Partner document expiry
- Push failure/SMS fallback
- Grouped overdue notes
- Multi-role deduplicated alert

Each notification contains routing reasons, delivery state, acknowledgment, and related work item.

---

## 11. Secure Communication Seed

Create contextual threads for:

- Family scheduling question
- Transportation delay
- Pharmacy refill clarification
- Partner trip assignment
- Authorization document request
- Incident family notification
- CAPA partner response
- Billing question
- Employee supervision feedback
- Intake missing-document request

Ensure:

- Some unread/read/acknowledged states
- Attachments
- External privacy-safe push text
- Different participant/family authority
- Long thread pagination sample

---

## 12. Incident and CAPA Seed Matrix

Create at least:

| Scenario | Count |
|---|---:|
| Falls/injuries | 28 |
| Medication events | 19 |
| Transportation events | 17 |
| Behavioral crises/aggression | 21 |
| Elopement/missing-person | 7 |
| Abuse/neglect allegation | 5 |
| Privacy/security | 4 |
| Service/documentation integrity | 11 |
| Staff injury/property | 9 |
| Complaints not classified as incidents | 22 |

CAPA examples:

- Repeated transportation handoff failures
- Medication delivery reconciliation errors
- Residential shift handoff omissions
- ABA mobile sync causing late notes
- Expired credential scheduling weakness
- Personal-funds receipt/reconciliation problem
- Partner late-trip SLA
- Failed incident deadline process

Each CAPA includes several actions, evidence, and effectiveness state.

---

## 13. Claims and Revenue Seed

Create:

- Ready claims
- Draft claims
- Submitted/accepted
- Rejected for format
- Denied for authorization
- Denied for missing signature
- Denied for provider enrollment
- Paid in full
- Partially paid
- Adjusted
- Private-pay invoices
- Vendor expenses

Include values, dates, payer, participant, service evidence, filing deadlines, and direct resolution actions.

---

## 14. Workflow Seed

Seed active workflow instances for:

- ABA intake
- Adult day intake
- IDD enrollment
- Authorization renewal
- Incident investigation
- CAPA
- Employee onboarding
- Credential renewal
- Partner onboarding
- Pharmacy refill
- Transportation exception
- Claim denial appeal
- Participant transfer/discharge
- Family consent

Each workflow has current stage, owner, due date, tasks, completed steps, and blocking items.

---

## 15. Configuration Template Seed

Create vendor templates:

- Small ABA Clinic
- Multi-location ABA Provider
- Adult Day Basic
- Adult Day with Transportation/Medication/Meals
- IDD Day and Community
- Residential Group Home Network
- Home Care with EVV
- Multi-service Community Care Organization

Capability packs:

- Memory Support
- Transportation
- Medication
- Family Portal
- Partner Portal
- Central Intake
- Central Billing
- Multi-location Governance
- Premium AI Voice
- Advanced Analytics
- Optional RAG

Customer master templates:

- BrightPath Standard ABA Configuration
- Sunrise Community Care Standard
- Horizon IDD/Residential Standard

Include template version updates with conflicts/overrides for compare screens.

---

## 16. Analytics Facts and Morning Brief Seed

Create daily facts for 90 days:

- Location census
- Program utilization
- Staff utilization/overtime
- Cancellation/no-show
- Transportation on-time
- Authorization risk
- Claim readiness/revenue
- Credential compliance
- Documentation timeliness
- Incident/CAPA
- Family communication response

Morning brief scenarios:

- Healthy normal day
- BrightPath authorization/revenue risk
- Sunrise transportation/medication day
- Horizon residential compliance day

Facts, statistical signals, and AI suggestions must be stored separately.

---

## 17. Empty and Edge States

Seed or make selectable:

- New location with no active participants
- Program with no transportation
- User with one role/context
- Partner with no current requests
- Family user with one dependent
- Facility with no urgent exceptions
- Draft conflict
- Expired guardianship
- User role revoked while offline
- Document service unavailable
- AI not licensed
- RAG not licensed
- Payer integration not configured

---

## 18. Data Validation Rules

Seed-validation script shall verify:

- Every foreign key resolves.
- Every active enrollment has a valid facility, enabled facility program, and person.
- Every scheduled service references compatible service/program.
- Every authorization limit references valid service.
- Every route passenger references transport profile and stops.
- Every medication administration references active or historically valid order.
- Every family access references relationship authority.
- Every partner request belongs to an active relationship unless intentionally expired scenario.
- Every work item references a source record.
- Every configuration snapshot references existing template versions.
- Financial amounts and units are nonnegative except explicit adjustments.
- All IDs are unique.

---

## 19. Prototype Performance Guidance

Generate extensive data but keep initial browser load efficient:

- Persist data once after generation.
- Load summary projections rather than every detailed record.
- Lazy-load ABA data points and medication administrations.
- Paginate lists.
- Use deterministic factories to generate additional records on reset rather than storing enormous source JSON.

Recommended loaded volume is sufficient to demonstrate millions-scale design patterns without placing millions of records in the browser.

---

## 20. Seed Definition of Done

The seed is complete when every major screen has:

- Multiple realistic records
- At least one normal case
- At least one warning/urgent case
- At least one draft/incomplete case where relevant
- Historical records
- Correct permissions for personas
- Valid linked context
- Meaningful quick actions
- Mobile-relevant data

No page should look like a generic template with `Lorem ipsum`, `Test User`, `Sample Item`, or repetitive placeholder values.
