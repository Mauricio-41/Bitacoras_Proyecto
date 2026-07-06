import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { loginGuard } from './guards/login.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login'),
    canActivate: [loginGuard],
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard'),
    canActivate: [authGuard],
    children: [
      {
        path: 'overview',
        loadComponent: () => import('./pages/dashboard/overview/overview'),
      },
      {
        path: 'logs',
        loadComponent: () => import('./pages/dashboard/logs/logs'),
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/dashboard/profile/profile'),
      },
      {
        path: 'settings',
        loadComponent: () => import('./pages/dashboard/settings/settings'),
      },
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];

