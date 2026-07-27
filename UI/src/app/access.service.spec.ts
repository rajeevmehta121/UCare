import { TestBed } from '@angular/core/testing';
import { AccessService } from './access.service';
import { MockDataService } from './mock-data.service';

describe('AccessService', () => {
  let access: AccessService;
  let data: MockDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    access = TestBed.inject(AccessService);
    data = TestBed.inject(MockDataService);
  });

  it('allows a persona when the permission is in the active tenant role bundle', () => {
    data.setPersona('user-maria-lopez');

    const decision = access.evaluate('transport.dispatch', 'user-luis-ramirez');

    expect(decision.allowed).toBeTrue();
    expect(decision.authoritySources).toContain('Center admin, intake, dispatcher, compliance, billing viewer');
    expect(decision.scope).toContain('SCCN');
    expect(decision.requiresIndependentApprover).toBeFalse();
  });

  it('denies missing permissions with a concrete denial reason', () => {
    data.setPersona('user-luis-ramirez');

    const decision = access.evaluate('billing.view');

    expect(decision.allowed).toBeFalse();
    expect(decision.denialReason).toContain('Missing permission billing.view');
    expect(decision.authoritySources).toEqual([]);
  });

  it('enforces separation of duties for protected billing submission', () => {
    data.setPersona('user-raj-mehta');

    const decision = access.evaluate('billing.submit', 'user-raj-mehta');

    expect(decision.allowed).toBeFalse();
    expect(decision.denialReason).toContain('Separation of duties');
    expect(decision.requiresIndependentApprover).toBeTrue();
    expect(decision.requiresReauthentication).toBeTrue();
  });

  it('requires reauthentication for configuration publishing even when allowed', () => {
    data.setPersona('user-raj-mehta');

    const decision = access.evaluate('configuration.publish');

    expect(decision.allowed).toBeTrue();
    expect(decision.requiresReauthentication).toBeTrue();
    expect(decision.requiresIndependentApprover).toBeFalse();
  });

  it('recomputes access and tenant scope after persona changes', () => {
    data.setPersona('user-elaine-carter');
    const familyDecision = access.evaluate('family.access');

    expect(familyDecision.allowed).toBeTrue();
    expect(familyDecision.scope).toContain('BPBHG');

    data.setPersona('user-maria-lopez');
    const mariaFamilyDecision = access.evaluate('family.access');

    expect(mariaFamilyDecision.allowed).toBeFalse();
    expect(mariaFamilyDecision.scope).toContain('SCCN');
  });
});
