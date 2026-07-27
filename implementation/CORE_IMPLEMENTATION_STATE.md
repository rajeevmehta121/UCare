# CORE_IMPLEMENTATION_STATE

## Release

- Release: `0`
- Governing contract: `Docs/Design/CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md`
- Last updated: `2026-07-27`

## Baseline repository state

- `.git` metadata: not present in current workspace
- Fallback preservation mode: additive edits plus implementation ledgers
- Existing top-level apps:
  - `UI/` Angular application
  - `API/` ASP.NET Core API
- Existing root files:
  - `README.md`
  - `IMPLEMENTATION_STATE.md`
  - `recompile.ps1`

## Baseline verification

| Check | Result | Notes |
|---|---|---|
| `dotnet build API/UCare.Api.csproj` | PASS | July 27, 2026 |
| `npm run build` in `UI/` | PASS | Bundle budget warnings remain |
| `npm run lint` in `UI/` | PASS | Design lint passes |
| `npm run test:ci` in `UI/` | PASS | 9/9 tests pass |

## Current implemented core surfaces

- Auth pages:
  - `/login`
  - `/forgot-password`
  - `/register-company`
- Authenticated shell:
  - top bar
  - compact left navigation
  - page header
  - role/facility context switching
- Core state/services:
  - `AuthService`
  - `AccessService`
  - `DraftService`
  - `MockDataService`
- Company/facility surface:
  - company overview strip
  - flat facility directory
  - facility overview
  - facility definition
  - facility programs
  - intake configuration handoff
  - compliance metadata
  - draft/approve/activate review surface

## Release 0 alignment decisions already applied

1. Company/facility remains visible because tenant, facility, organization association, context, and configuration are in Release 0 scope.
2. Organization is treated as a required facility association, not a required navigation parent.
3. Program remains a facility workspace concept rather than a visible hierarchy level.
4. Current company page work is retained and adapted, not removed.

## Known Release 0 gaps

- No `implementation` ledger existed before this pass.
- No explicit Organization Administration route/workspace yet.
- No formal effective configuration inspector launch surface from company/facility page yet.
- No production storage abstraction implementation beyond seeded/mock behavior.
- No documented route migration ledger existed before this pass.
- No core acceptance matrix existed before this pass.

## Next milestone focus

- Complete Release 0 inventories and traceability files
- Continue shell/context/access/core hardening
- Keep care-domain expansion out of scope unless needed to prove shared platform behavior

