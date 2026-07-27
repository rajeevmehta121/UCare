import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MockDataService } from './mock-data.service';

export const workflowRouteGuard: CanActivateFn = (route) => {
  const runId = route.paramMap.get('runId');
  const data = inject(MockDataService);
  const run = data.db().workflowRuns.find((item) => item.id === runId);
  if (run && data.persona().tenantIds.includes(run.tenantId)) {
    return true;
  }

  return inject(Router).parseUrl('/work');
};
