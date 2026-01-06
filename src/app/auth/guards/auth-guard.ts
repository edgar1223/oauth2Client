import { ActivatedRouteSnapshot, CanActivateFn } from '@angular/router';

// src/app/auth/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
   
    if (this.authService.isAuthenticated()) {
      return true;
    }
    const code = route.queryParamMap.get('code');
    if (code) {
      return true;
    }

    window.location.href =
      'http://localhost:9000/oauth2/authorize' +
      '?response_type=code' +
      '&client_id=visorus-erp-client' +
      '&redirect_uri=http://localhost:4200/oauth/callback' +
      '&scope=erp.read';

    return false;
  }
}
