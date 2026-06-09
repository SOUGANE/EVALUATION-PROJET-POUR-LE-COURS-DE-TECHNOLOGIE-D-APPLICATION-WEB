import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const raw = localStorage.getItem('uchk_user');
  if (!raw) {
    router.navigate(['/login']);
    return false;
  }
  const user = JSON.parse(raw) as { role: string };
  const allowedRoles: string[] = route.data?.['roles'] ?? [];
  if (!allowedRoles.length || allowedRoles.includes(user.role)) return true;
  router.navigate(['/login']);
  return false;
};
