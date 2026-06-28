import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: 'etudiant',
    canActivate: [authGuard, roleGuard],
    data: { role: 'ETUDIANT' },
    loadChildren: () => import('./features/etudiant/etudiant.routes').then(m => m.etudiantRoutes)
  },
  {
    path: 'service-pedagogique',
    canActivate: [authGuard, roleGuard],
    data: { role: 'SERVICE_PEDAGOGIQUE' },
    loadChildren: () => import('./features/service-pedagogique/service-pedagogique.routes').then(m => m.servicePedagogiqueRoutes)
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { role: 'ADMIN' },
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.adminRoutes)
  },
  { path: '**', redirectTo: '' }
];
