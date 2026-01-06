// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { OauthCallback } from './auth/pages/oauth-callback/oauth-callback';
import { CodeGuard } from './auth/guards/code-guard';
import { AuthGuard } from './auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [AuthGuard],
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'oauth/callback',
    component: OauthCallback,
    canActivate: [CodeGuard],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
