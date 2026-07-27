# Unified Care Operations Platform — Changelog v1.2

## Purpose

This revision simplifies the organizational operating model after product-owner review. It preserves legal, billing, compliance, and multi-program requirements while removing unnecessary hierarchy from the user experience.

## Primary Decision

Normal users navigate:

```text
Tenant / Company
→ Facility
→ Program workspace when needed
```

Organizations remain supporting legal/administrative entities assigned directly to facilities. They are not required navigation parents.

## Functional Changes

1. Removed Ownership Group, Division/Region, Service Area, and Program Location as mandatory visible hierarchy levels.
2. Added one common Facility model covering physical buildings, depots, administrative offices, virtual facilities, and home/community service areas.
3. Required every facility to identify one owning organization, one facility type, and one or more enabled programs/service lines.
4. Made regions/districts optional tags or grouping constructs.
5. Preserved an internal `FacilityProgram` model only where program-specific enrollment, configuration, billing, or permissions require it.
6. Added historical organization responsibility rules so restructuring does not rewrite finalized service, claim, incident, or audit history.
7. Updated company/facility screens, route structure, access scopes, template publication, CAPA roll-ups, partner relationships, seed data, and mock models.
8. Replaced Portfolio terminology with Company terminology in normal customer-facing screens.

## Compatibility

This revision supersedes v1.1 for implementation. All v1.1 review corrections remain in force unless explicitly simplified here.
