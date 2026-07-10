import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  // Evita erro quando o Angular roda no servidor (SSR)
  if (typeof window === 'undefined') {
    return true;
  }

  const usuario = localStorage.getItem('usuario');

  if (usuario) {
    return true;
  }

  router.navigate(['/login']);

  return false;

};