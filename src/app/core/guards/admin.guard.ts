import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();

  // Vérifier si l'utilisateur est connecté
  if (!user) {
    router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  // Vérifier si l'utilisateur est admin
  if (user.typeUtilisateur === 'ADMINISTRATEUR' || user.groupe?.nomGroupe === 'ADMIN_BANQUE') {
    return true;
  }

  // Si pas admin, rediriger vers une page d'accès refusé
  router.navigate(['/auth/access']);
  return false;
};