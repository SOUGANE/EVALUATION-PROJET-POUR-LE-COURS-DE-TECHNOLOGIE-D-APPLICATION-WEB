import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'etudiant',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ETUDIANT'] },
    loadChildren: () =>
      import('./features/etudiant/etudiant.routes').then(m => m.ETUDIANT_ROUTES)
  },
  {
    path: 'formateur',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ENSEIGNANT', 'ENSEIGNANT_ASSOCIE', 'TUTEUR'] },
    loadChildren: () =>
      import('./features/formateur/formateur.routes').then(m => m.FORMATEUR_ROUTES)
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    loadChildren: () =>
      import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'formation',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/formation/formation.routes').then(m => m.FORMATION_ROUTES)
  },
  {
    path: 'communication',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/communication/communication.routes').then(m => m.COMMUNICATION_ROUTES)
  },
  {
    path: 'insertion',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['APPUI_INSERTION', 'ADMIN'] },
    loadChildren: () =>
      import('./features/insertion/insertion.routes').then(m => m.INSERTION_ROUTES)
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
