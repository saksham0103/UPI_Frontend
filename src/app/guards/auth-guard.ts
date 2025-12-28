import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token';

export const RoleGuard: CanActivateFn = (route) => {

  const tokenService = inject(TokenService);
  const router = inject(Router);

  const token = tokenService.getToken();
  const role = tokenService.getRole();
  const expectedRole = route.data['role'];

  if (!token || role !== expectedRole) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
