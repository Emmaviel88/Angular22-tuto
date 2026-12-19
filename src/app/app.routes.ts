import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Dashboard } from './pages/dashboard/dashboard';
import { DashboardHome } from './pages/dashboard-home/dashboard-home';
import { Settings } from './pages/settings/settings';
import { Profile } from './pages/profile/profile';
import { Orders } from './pages/orders/orders';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/login',
    pathMatch: 'full',
  },
  {
    path: 'pages/login',
    component: Login,
  },
  {
    path: 'pages/register',
    component: Register,
  },
  {
    path: 'pages/home',
    component: Home,
  },
  {
    path: 'pages/about',
    // component: About,
    loadComponent: () => import('./pages/about/about').then((c) => c.About),
  },
  {
    path: 'pages/contact',
    // component: Contact,
    loadComponent: () => import('./pages/contact/contact').then((c) => c.Contact),
  },
  // Example of lazzy loading for the products module (if implemented)
  {
    path: 'pages/products',
    // component: Products,
    loadComponent: () => import('./pages/products/products').then((c) => c.Products),
  },
  {
    path: 'pages/product-details/:id',
    component: ProductDetails,
  },
  {
    path: 'pages/page-not-found',
    component: PageNotFound,
  },
  {
    // Lazy load the dashboard module routes
    path: 'pages/dashboard',
    loadChildren: () => import('./pages/dashboard/dashbord-routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'pages/page-not-found',
  },
];
