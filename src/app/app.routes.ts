import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { dashboardMatchGuard } from './guards/dashboard-match-guard';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ProductDetails } from './pages/product-details/product-details';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
  {
    // Redirect the root-path (empty-path) to the login page
    path: '',
    redirectTo: 'pages/login',
    pathMatch: 'full',
  },
  {
    // Route for the login Component
    path: 'pages/login',
    component: Login,
  },
  {
    // Route for the register Component
    path: 'pages/register',
    component: Register,
  },
  {
    // Route for the home Component
    path: 'pages/home',
    component: Home,
  },
  {
    // Lazy-loading for the About Component
    path: 'pages/about',
    loadComponent: () => import('./pages/about/about').then((c) => c.About),
  },
  {
    // Lazy-loading for the Contact Component
    path: 'pages/contact',
    loadComponent: () => import('./pages/contact/contact').then((c) => c.Contact),
  },
  {
    // Lazy-loading for the Products Component
    path: 'pages/products',
    loadComponent: () => import('./pages/products/products').then((c) => c.Products),
  },
  {
    // Example of parameterized route for the Product Details Component
    path: 'pages/product-details/:id',
    component: ProductDetails,
  },
  {
    // Route for the Page Not Found Component
    path: 'pages/page-not-found',
    component: PageNotFound,
  },
  {
    // Lazy-load the full dashboard-routes module
    // ('full' except if inside the dashboard-routes itself are lazy-loaded components)
    path: 'pages/dashboard',
    // Protect the dashboard routes with the authentication guard
    canActivate: [authGuard],

    // Use the dashboardMatchGuard to check if the user is allowed to access the dashboard routes
    // canMatch: [dashboardMatchGuard],
    loadChildren: () => import('./pages/dashboard/dashbord-routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    // Wildcard route for a 404 page
    path: '**',
    redirectTo: 'pages/page-not-found',
  },
];
