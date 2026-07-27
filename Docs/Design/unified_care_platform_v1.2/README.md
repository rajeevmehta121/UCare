# Unified Care Operations Platform Documentation Package

**Version:** 1.2 — Simplified Company-to-Facility Structure

This package consolidates the complete product discussion into seven coordinated Markdown specifications.

## Files

### 1. `01_Very_Detailed_Functional_Requirements.md`

The functional source of truth covering:

- Multi-industry editions
- Simplified Tenant/Company → Facilities operating structure
- Template-first customization
- People, intake, enrollment, plans, scheduling, service delivery
- ABA, adult day, memory support, IDD/HCBS, residential, and home care
- Transportation and medication
- Workforce and multiple roles
- Participant/family access
- Notifications and reminders
- Secure communication
- Partner/supplier portal
- Incident, CAP, and CAPA
- Customer-configurable compliance
- Billing and authorizations
- Backblaze B2 documents
- Optional knowledge/RAG
- SLM/LLM/voice
- Overnight analytics
- Mobile/offline, security, performance, and NFRs

### 2. `02_Very_Detailed_Screens_Navigation_Validations_Usability.md`

The screen and UX behavior source of truth covering:

- Global shells and navigation
- My Work and multi-role workspaces
- More than 100 screen/page definitions and route families
- Quick actions
- Screen-specific validations
- Desktop, tablet, phone, family, and partner behavior
- Error/recovery behavior
- Mobile coverage matrix
- Usability acceptance checklist

### 3. `03_Strict_Compact_Mobile_UI_Requirements.md`

The strict visual/UI constitution covering:

- Typography, spacing, radii, control and row heights
- Density modes
- Compact ERP layout rules
- Tables, forms, drawers, dashboards, work items, and mobile
- Accessibility
- Prohibited oversized AI-generated patterns
- Automated design linting and visual/density tests

### 4. `04_Angular_Framework_and_UI_Architecture.md`

The Angular framework and UI architecture covering:

- Angular 22+ standalone structure
- Signals/state
- Application shells
- Context, edition, terminology, entitlement, and access engines
- Template runtime and compiled configuration
- Routes/guards
- Universal draft framework
- Design-system components
- Responsive and Capacitor abstractions
- Secure communication, AI, voice, offline sync, resilience, and testing

### 5. `05_Full_Angular_Working_Prototype_Specification.md`

The full implementation contract for a working prototype, written for a capable AI coding agent and optimized for Codex, covering:

- Exact project structure
- Typed models and enums
- Mock database and repositories
- Mock services
- Guards/directives
- Complete route tree
- Required components
- Executable end-to-end workflows
- Offline/failure simulations
- Backblaze/AI/voice mocks
- Tests and implementation work packages
- Strict definition of done

This file is intended to instruct a capable AI coding agent—especially Codex—to create the actual Angular prototype. It is not merely a product outline.

### 6. `06_Three_Organizations_and_Extensive_Dummy_Data.md`

The deterministic synthetic data plan covering three tenant/companies:

- BrightPath Behavioral Health Group — four ABA facilities/service areas
- Sunrise Community Care Network — five adult day, memory, home-care, and transportation facilities
- Horizon Ability & Living Services — five IDD, day, residential, employment, supported-living, and transport facilities
- Hundreds of realistic participants, family members, employees, services, schedules, routes, medications, claims, incidents, documents, communications, and exceptions
- Demo personas and scenario states
- Validation requirements for the generator

### 7. `07_Seamless_Multiple_Roles_and_Access_Requirements.md`

The dedicated multiple-role source of truth covering:

- One identity with simultaneous roles
- Role/job/workflow/case/delegation separation
- Effective-access calculation
- Scope boundaries
- Permission composition and toxic combinations
- Separation of duties
- My Work consolidation
- Navigation and notification deduplication
- Delegation, case grants, family/partner differences
- Mobile, performance, audit, and test requirements

## Version 1.2 Corrections

This revision incorporates the independent review and an additional implementation-readiness pass. Major corrections include:

- Simplified normal navigation to `Tenant/Company → Facility`
- Made Organization a required facility association rather than a navigation parent
- Added facility type plus enabled-program/service-line configuration
- Replaced visible facility-program hierarchy with facility program workspaces
- Converted regions/service areas into optional facility types or grouping tags
- Updated access scopes, routes, seed data, CAPA roll-ups, templates, and mock models
- Preserved historical organization and billing responsibility on finalized records
- Retained all v1.1 implementation-readiness corrections
- Structured implementation-state tracking across AI-agent sessions
- Mock latency profiles tied to UX resilience testing

See `CHANGELOG_v1.2.md` for the hierarchy simplification, `CHANGELOG_v1.1.md` for the prior implementation-readiness corrections, and `IMPLEMENTATION_STATE_TEMPLATE.md` for the required running implementation ledger.

## Supporting Files

- `CHANGELOG_v1.2.md` — simplified company-to-facility structure and all affected model/UI changes.
- `CHANGELOG_v1.1.md` — prior implementation-readiness corrections retained by v1.2.
- `IMPLEMENTATION_STATE_TEMPLATE.md` — mandatory structured running ledger for the AI coding agent.
- `MANIFEST.md` — file statistics and package inventory.

## Source-of-Truth Precedence

When statements overlap, use this order:

1. Functional behavior: File 1
2. Screen/navigation/validation behavior: File 2
3. Visual/density/mobile UI rules: File 3
4. Angular framework architecture: File 4
5. Prototype implementation details: File 5
6. Seed organizations and data: File 6
7. Multiple-role details: File 7 overrides general access statements where more specific

If a true contradiction remains, preserve the safer, more secure, more accessible, and more user-efficient behavior and record the decision.

## Recommended Use with an AI Coding Agent

1. Provide this README and Files 1–4 first so the AI coding agent understands the product and framework.
2. Use File 5 as the primary implementation instruction.
3. Include File 6 when building the seed generator.
4. Include File 7 during authentication/access/My Work implementation and testing.
5. Require the AI coding agent to complete the work packages and human-review gates in File 5 sequentially, keep `IMPLEMENTATION_STATE.md` current, and keep the entire application buildable.

## FormuLabz Reference Boundary

The package uses FormuLabz as a conceptual reference for a connected cross-functional operating workflow, role-based shared work, calm navigation, and AI embedded in business activity. It does not assume access to or clone the authenticated FormuLabz application, and it does not copy its cosmetic-manufacturing screens.

## Working Product Name

`Unified Care Operations Platform` is a neutral working title. A final brand name can be applied later without changing the domain and framework structure.
