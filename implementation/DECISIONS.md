# Release 0 Decisions

## 2026-07-27

### D-001 Release 0 contract takes precedence

- Decision: `Docs/Design/CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md` is now the governing implementation contract.
- Reason: user explicitly approved pivot to Release 0 core implementation.
- Impact: current work is interpreted through a core-platform lens; deeper domain expansion is deferred unless required to prove shared core behavior.

### D-002 No git metadata in workspace

- Decision: use documented additive fallback instead of git branch/tag safety steps.
- Reason: workspace is not a git repository.
- Impact: preservation is handled through non-destructive edits and implementation ledgers under `implementation/`.

### D-003 Preserve current company/facility surface and adapt it

- Decision: keep the existing company/facility page and adapt it to Release 0 requirements rather than removing it.
- Reason: tenant/company, facility context, organization association, and configuration are within Release 0 scope.
- Impact: current facility page remains active and is treated as a core administrative/context surface.

### D-004 Organization remains administrative association, not navigation parent

- Decision: keep organization visible in facility administration but not as a required operational navigation level.
- Reason: matches v1.2 simplification and Release 0 core context model.
- Impact: company page shows owning organization while normal navigation remains `Company -> Facility`.

