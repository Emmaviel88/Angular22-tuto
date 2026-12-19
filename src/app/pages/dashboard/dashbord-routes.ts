import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../guards/unsaved-changes-guard';
import { Dashboard } from '../dashboard/dashboard';
import { DashboardHome } from '../dashboard-home/dashboard-home';
import { Settings } from '../settings/settings';
import { Profile } from '../profile/profile';
import { Orders } from '../orders/orders';
import { dashChildGuard } from '../../guards/dash-child-guard';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: Dashboard,
    // Protect the child-routes with the dashChildGuard
    canActivateChild: [dashChildGuard],
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: DashboardHome,
      },
      {
        // example of Lazy-loading route for the Settings component
        path: 'settings',
        loadComponent: () => import('../settings/settings').then((c) => c.Settings),
      },
      {
        path: 'profile',
        // Protect the route with the unsavedChangesGuard to prevent navigation if there are unsaved changes
        canDeactivate: [unsavedChangesGuard],
        component: Profile,
      },
      {
        path: 'orders',
        component: Orders,
      },
    ],
  },
];
