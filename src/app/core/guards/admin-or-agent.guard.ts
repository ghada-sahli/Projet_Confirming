import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminOrAgentGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();

  // Vérifier si l'utilisateur est connecté
  if (!user) {
    router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  // ✅ Autoriser ADMIN + AGENT_BANCAIRE
  if (user.typeUtilisateur === 'ADMINISTRATEUR' || 
      user.typeUtilisateur === 'AGENT_BANCAIRE') {
    return true;
  }

  // Si ni admin ni agent, rediriger vers accès refusé
  router.navigate(['/auth/access']);
  return false;
};