// src/app/auth/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// src/app/auth/guards/code.guard.ts

@Injectable({
  providedIn: 'root'
})
export class CodeGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const code = route.queryParamMap.get('code');

    if (code) {
      return true;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
