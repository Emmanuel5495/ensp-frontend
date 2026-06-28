import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: 'users',
    loadComponent: () => import('./users/users-list').then(m => m.UsersList)
  },
  {
    path: 'annees',
    loadComponent: () => import('./annees/annees-list').then(m => m.AnneesList)
  },
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];
