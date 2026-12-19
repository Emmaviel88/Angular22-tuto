import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const dashChildGuard: CanActivateChildFn = (childRoute, state) => {
  const router = inject(Router);

  const isLoggedIn = true; // Replace this with your actual authentication check logic

  // return isLoggedIn;

  if (isLoggedIn) {
    return true;
  }

  return router.createUrlTree(['/pages/login']);
};
