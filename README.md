# Unified Care Operations Platform

This workspace contains a compact ERP-style care operations application based on the markdown specifications in `Docs/Design`.

## Projects

- `UI` - Angular standalone application with deterministic seed data.
- `API` - .NET API exposing matching care operations endpoints.

## Run

```powershell
cd UI
npm start
```

UI URL: `http://localhost:4309`

Design-system gallery: `http://localhost:4309/component-gallery`

```powershell
cd API
npm start
```

API URL: `http://localhost:50009`

The API `npm start` script wraps `dotnet run --project UCare.Api.csproj --urls http://127.0.0.1:50009`.

## Verify

```powershell
cd UI
npm run build
npm run generate:requirements
npm run lint
npm run seed:validate
npm run screen-spec:validate
npm run architecture:validate
npm run test:ci
npm run e2e
```

```powershell
cd API
dotnet build
```

Useful API endpoints:

- `GET /api/lookups`
- `GET /api/tenants`
- `GET /api/facilities?tenantId=tenant-sunrise`
- `GET /api/participants?tenantId=tenant-sunrise`
- `GET /api/work-items?tenantId=tenant-sunrise`
- `POST /api/work-items/work-sun-route-driver/resolve`
- `GET /api/operations/billing?tenantId=tenant-sunrise`
- `GET /api/operations/workforce?tenantId=tenant-sunrise`
- `GET /api/operations/compliance?tenantId=tenant-sunrise`
- `GET /api/drafts?tenantId=tenant-sunrise`
- `GET /api/template-setups?tenantId=tenant-sunrise`
- `POST /api/template-setups/setup-sun-adult-day/validate`
- `POST /api/template-setups/setup-sun-adult-day/publish`
- `GET /api/failure-simulations`
- `GET /api/morning-briefs?tenantId=tenant-sunrise`
- `POST /api/morning-briefs/brief-tenant-sunrise/generate`
- `POST /api/morning-briefs/brief-tenant-sunrise/recommendations/rec-route-b-staffing/accept`
- `POST /api/morning-briefs/brief-tenant-sunrise/recommendations/rec-med-refusal-review/mark-incorrect`
- `GET /api/secure-threads?tenantId=tenant-sunrise`
- `POST /api/secure-threads/thread-sun-family-eta/preview`
- `POST /api/secure-threads/thread-sun-family-eta/send`
- `GET /api/partner-requests?tenantId=tenant-sunrise`
- `POST /api/partner-requests/partner-req-sun-pharmacy-refill/accept`
- `POST /api/partner-requests/partner-req-sun-wheelchair-trip/clarify`
- `POST /api/partner-requests/partner-req-sun-pharmacy-refill/reconcile`
- `GET /api/family-portals?tenantId=tenant-brightpath&familyUserId=user-elaine-carter`
- `POST /api/family-portals/family-portal-elaine-carter/dependents/person-bp-client-0002/select`
- `POST /api/family-portals/family-portal-elaine-carter/signatures/fam-sig-emily-plan/sign`
- `POST /api/family-portals/family-portal-elaine-carter/feedback/fam-feedback-jason-route/submit`
- `POST /api/family-portals/family-portal-elaine-carter/sharing/fam-share-jason-school/request`
- `GET /api/admin/users?tenantId=tenant-sunrise`
- `POST /api/admin/users/user-maria-lopez/preview`
- `POST /api/admin/users/user-maria-lopez/sessions/sess-maria-laptop/revoke`
- `POST /api/admin/users/user-raj-mehta/role-change`
- `GET /api/scenarios?tenantId=tenant-sunrise`
- `GET /api/screen-specs`
- `GET /api/screen-specs/billing`
- `GET /api/screen-specs/workforce`
- `GET /api/screen-specs/compliance`
- `GET /api/screen-pages`
- `GET /api/screen-pages?screenId=compliance`
- `GET /api/workflow-runs?tenantId=tenant-sunrise`
- `GET /api/workflow-runs/run-family-partner`
- `POST /api/workflow-runs/run-family-partner/action`
- `GET /api/workflow-field-edits?runId=run-family-partner`
- `POST /api/workflow-runs/run-adult-day-journey/advance`
- `POST /api/workflow-runs/run-adult-day-journey/resolve-blocker`
- `GET /api/storage-items?tenantId=tenant-sunrise`
- `GET /api/ai-voice-jobs?tenantId=tenant-sunrise`
- `GET /api/audit?tenantId=tenant-sunrise`
- `POST /api/access/evaluate`
- `GET /api/summary?tenantId=tenant-sunrise`
- `GET /api/seed/validate`

## Notes

Angular 20 is used because Angular CLI 22 rejects the installed Node `v24.0.0`; it requires Node `v24.15.0` or newer, `v22.22.3` or newer, or Node 26+.

`npm run e2e` uses Playwright and starts both the Angular UI (`http://127.0.0.1:4309`) and API (`http://127.0.0.1:50009`) automatically.

`npm run test:ci` runs focused Angular unit tests for access evaluation and IndexedDB-backed local draft recovery.

`/component-gallery` renders the documented compact ERP `cp-*` wrapper set with operational dummy data so design-system coverage is visible and testable.

`npm run generate:requirements` creates the governed Angular page/component-family library from the design-derived screen specs. The current UI tree has 330 files, 312 Angular components, and 310 `cp-*` selectors; `npm run architecture:validate` enforces ERP-scale decomposition.

`npm audit --omit=dev` reports zero runtime vulnerabilities. `npm audit` reports three moderate advisories in the Angular CLI dev dependency chain; npm's suggested fix currently requires a breaking CLI upgrade.
