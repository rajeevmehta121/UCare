# Existing Code Inventory

Updated: `2026-07-27`

## Repository summary

| Path | Classification | Notes |
|---|---|---|
| `UI/` | EXTEND | Existing Angular application is the primary Release 0 frontend |
| `API/` | EXTEND | Existing ASP.NET Core API is the primary Release 0 backend |
| `Docs/Design/` | PRESERVE | Governing specifications and contracts |
| `recompile.ps1` | PRESERVE | Existing orchestration script |
| `IMPLEMENTATION_STATE.md` | PRESERVE | Legacy root implementation state retained |

## UI inventory

### Core files

| File | Classification | Reason |
|---|---|---|
| `UI/src/app/app.ts` | EXTEND | Shell composition, routing state, company/facility core integration |
| `UI/src/app/app.html` | EXTEND | Core shell template and company surface wiring |
| `UI/src/app/app.routes.ts` | PRESERVE | Existing route structure currently valid |
| `UI/src/app/app.scss` | EXTEND | Shared shell density and layout |
| `UI/src/app/domain.ts` | EXTEND | Shared typed models for Release 0 core context and facility metadata |
| `UI/src/app/mock-data.service.ts` | EXTEND | Seeded core runtime, auth/session, workflow, facility/configuration state |
| `UI/src/app/auth.service.ts` | EXTEND | Shared authentication/session layer |
| `UI/src/app/access.service.ts` | EXTEND | Effective access evaluation foundation |
| `UI/src/app/draft.service.ts` | EXTEND | Draft/autosave foundation |
| `UI/src/app/screen-registry.ts` | PRESERVE | Current route/workspace registry |

### Company/facility core files

| File | Classification | Reason |
|---|---|---|
| `UI/src/app/features/company/facility-management-panel.component.ts` | EXTEND | Current Release 0 company/facility core administration surface |
| `UI/src/app/features/shell/page-header.component.ts` | EXTEND | Primary action wiring needed for core flows |
| `UI/src/app/features/shell/app-side-nav.component.*` | EXTEND | Core shell navigation density and grouping |
| `UI/src/app/features/shell/app-topbar.component.*` | EXTEND | Tenant/facility context switching |

### Route inventory

Current explicit route families:

- `/login`
- `/forgot-password`
- `/register-company`
- `/workflow/:runId`
- `/component-gallery`
- `/:screenId` where `screenId` is one of:
  - `work`
  - `company`
  - `participants`
  - `intake`
  - `operations`
  - `schedule`
  - `transport`
  - `medication`
  - `incidents`
  - `capa`
  - `billing`
  - `documents`
  - `partners`
  - `family`
  - `analytics`
  - `plans`
  - `services`
  - `workforce`
  - `notifications`
  - `compliance`
  - `configuration`
  - `admin`

## API inventory

| File | Classification | Reason |
|---|---|---|
| `API/Program.cs` | EXTEND | Existing minimal API hosts Release 0 mock/service endpoints |
| `API/appsettings.json` | PRESERVE | Current base configuration |
| `API/appsettings.Development.json` | PRESERVE | Current development configuration |
| `API/UCare.Api.csproj` | PRESERVE | Existing backend project file remains valid |

## Baseline command status

| Command | Result |
|---|---|
| `dotnet build API/UCare.Api.csproj` | PASS |
| `npm run build` in `UI/` | PASS with bundle-budget warnings |
| `npm run lint` in `UI/` | PASS |
| `npm run test:ci` in `UI/` | PASS |

