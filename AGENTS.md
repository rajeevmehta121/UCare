# UCare Repository Agent Instructions

This repository is governed by:

1. `Docs/Design/CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md`
2. `Docs/Design/_req_v12/unified_care_platform_v1.2/01_Very_Detailed_Functional_Requirements.md`
3. `Docs/Design/_req_v12/unified_care_platform_v1.2/02_Very_Detailed_Screens_Navigation_Validations_Usability.md`
4. `Docs/Design/_req_v12/unified_care_platform_v1.2/03_Strict_Compact_Mobile_UI_Requirements.md`

## Current implementation mode

- Release target: `Release 0`
- Scope: production platform core only
- Primary frontend: Angular app under `UI/`
- Primary backend: ASP.NET Core app under `API/`
- Current workspace has no `.git` metadata; use additive, non-destructive changes and maintain implementation ledgers under `implementation/`

## Non-destructive rules

- Preserve existing routes and route semantics where possible.
- Extend current Angular and API applications in place.
- Do not delete feature code without explicit approval and a recorded deprecation path.
- Keep current ports unless explicitly changed by the user:
  - Angular: `4309`
  - API: `50009`

## Release 0 practical focus

- ERP shell and density
- Authentication/session flow
- Tenant/company and facility context
- Organization association to facility
- Multi-role access and effective permission evaluation
- My Work and workflow runtime
- Draft/autosave/versioning foundation
- Template/configuration runtime
- Audit, notifications, secure communication, document/storage abstractions
- Offline/resilience/diagnostics scaffolding

## Out of Release 0 scope

- Full domain-complete ABA, adult day, medication, transport, claims, CAPA, and other later care workflows
- Large domain expansions that bypass core platform hardening

