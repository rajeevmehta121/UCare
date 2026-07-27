import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { getScreenRoute } from './screen-registry';

export const screenRouteGuard: CanActivateFn = (route) => {
  const screenId = route.paramMap.get('screenId');
  if (getScreenRoute(screenId)) {
    return true;
  }

  return inject(Router).parseUrl('/work');
};
