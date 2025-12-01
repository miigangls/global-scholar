import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },
  {
    path: 'splash',
    loadComponent: () => import('./pages/splash/splash.page').then(m => m.SplashPage)
  },
  {
    path: 'profile-creation',
    loadComponent: () => import('./pages/profile-creation/profile-creation.page').then(m => m.ProfileCreationPage)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.routes)
  },
  {
    path: 'scholarship-detail/:id',
    loadComponent: () => import('./pages/scholarship-detail/scholarship-detail.page').then(m => m.ScholarshipDetailPage)
  }
];