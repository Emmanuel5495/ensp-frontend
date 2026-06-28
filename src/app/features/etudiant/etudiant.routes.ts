import { Routes } from '@angular/router';

export const etudiantRoutes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'preinscription',
    loadComponent: () => import('./preinscription/preinscription').then(m => m.Preinscription)
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
