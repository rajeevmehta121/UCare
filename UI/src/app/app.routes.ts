import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { publicOnlyGuard } from './public-only.guard';
import { RouteMarkerComponent } from './route-marker.component';
import { screenRouteGuard } from './screen-route.guard';
import { screenRoutes } from './screen-registry';
import { workflowRouteGuard } from './workflow-route.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'work' },
  {
    path: 'login',
    canActivate: [publicOnlyGuard],
    loadComponent: () => import('./features/auth/login-page.component').then((m) => m.LoginPageComponent),
  },
  {
    path: 'forgot-password',
    canActivate: [publicOnlyGuard],
    loadComponent: () => import('./features/auth/forgot-password-page.component').then((m) => m.ForgotPasswordPageComponent),
  },
  {
    path: 'register-company',
    canActivate: [publicOnlyGuard],
    loadComponent: () => import('./features/auth/register-company-page.component').then((m) => m.RegisterCompanyPageComponent),
  },
  {
    path: 'workflow/:runId',
    component: RouteMarkerComponent,
    canActivate: [authGuard, workflowRouteGuard],
  },
  {
    path: 'component-gallery',
    canActivate: [authGuard],
    loadComponent: () => import('./ui/component-gallery.component').then((m) => m.ComponentGalleryComponent),
  },
  {
    path: ':screenId',
    component: RouteMarkerComponent,
    canActivate: [authGuard, screenRouteGuard],
    data: { screenRoutes },
  },
  { path: '**', redirectTo: 'login' },
];
