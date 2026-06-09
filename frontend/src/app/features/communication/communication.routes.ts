import { Routes } from '@angular/router';

export const COMMUNICATION_ROUTES: Routes = [
  { path: '', redirectTo: 'comptes-rendus', pathMatch: 'full' },
  {
    path: 'comptes-rendus',
    loadComponent: () =>
      import('./comptes-rendus/comptes-rendus.component').then(m => m.ComptesRendusComponent)
  }
];
