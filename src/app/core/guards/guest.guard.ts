import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/utilisateur.model';

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    return true;
  }

  const user = authService.getCurrentUser();
  switch (user?.role) {
    case Role.ETUDIANT:
      router.navigate(['/etudiant/dashboard']);
      break;
    case Role.SERVICE_PEDAGOGIQUE:
      router.navigate(['/service-pedagogique/dashboard']);
      break;
    case Role.ADMIN:
      router.navigate(['/admin/users']);
      break;
    default:
      router.navigate(['/']);
  }
  return false;
};
