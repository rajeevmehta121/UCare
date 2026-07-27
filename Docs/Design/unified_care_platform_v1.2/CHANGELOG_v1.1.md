# Unified Care Operations Platform — Changelog v1.1

## Purpose

This revision applies implementation-readiness corrections identified through an independent package review and a second architecture pass. It does not redesign the product.

## P0 Corrections

1. Replaced the incorrect one-size-fits-all `ScopedEntity` requirement with tenant-, legal-organization-, and program-scoped base contracts.
2. Added governed `TenantMembership` and explicit tenant-context switching.
3. Reclassified Raj Mehta as a visibly development-only demo navigator rather than a production cross-tenant portfolio role.
4. Added structured `IMPLEMENTATION_STATE.md` tracking and four mandatory human-review gates.
5. Split oversized work packages into smaller execution units.

## P1 Corrections

1. Added Elaine Carter’s second dependent with distinct authority.
2. Added named partner users David Chen and Nina Foster with seeded partner work.
3. Expanded `ProgramType` for senior wellness, community participation, personal assistance, vocational training, and service coordination.
4. Added CAPA scope level, affected locations, roll-up policy, local-action requirement, and location roll-up model.
5. Clarified that signatures are independent attestation requirements rather than a universal lifecycle status.
6. Added signature requirements to the prototype database contract.

## P2 Corrections

1. Corrected `adL`/`iadL` string casing to `adl`/`iadl`.
2. Added prototype latency profiles and clarified that mock latency validates UX resilience, not production p95 API performance.
3. Generalized build-agent wording while keeping Codex as the optimized target.

## Compatibility

This revision supersedes package v1.0. Existing product decisions remain valid unless explicitly corrected above.
