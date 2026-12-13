import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const guestOnlyGuard: CanActivateFn = (_route, _state) => {
  const router = inject(Router);
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  if (isAuthenticated) {
    return router.parseUrl('/feed');
  }
  
  return true;
};
