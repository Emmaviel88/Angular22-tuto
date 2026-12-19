import { CanMatchFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
export const dashboardMatchGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);

  const isLoggedIn = true; // Replace this with your actual authentication check logic
  if (isLoggedIn) {
    return true;
  }

  return router.createUrlTree(['/pages/login']);
};
