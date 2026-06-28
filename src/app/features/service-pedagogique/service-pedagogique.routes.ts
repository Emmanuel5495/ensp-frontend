import { Routes } from '@angular/router';

export const servicePedagogiqueRoutes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'dossiers',
    loadComponent: () => import('./dossiers/dossiers-list').then(m => m.DossiersList)
  },
  {
    path: 'dossiers/:id',
    loadComponent: () => import('./dossiers/dossier-detail').then(m => m.DossierDetail)
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
