import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token';

export const RoleGuard: CanActivateFn = (route) => {

  const tokenService = inject(TokenService);
  const router = inject(Router);

  const expectedRole = route.data['role'];
  const actualRole = tokenService.getRole();

  if (!actualRole || actualRole !== expectedRole) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
