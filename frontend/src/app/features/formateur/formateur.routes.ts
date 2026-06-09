import { Routes } from '@angular/router';

export const FORMATEUR_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/formateur-dashboard.component').then(m => m.FormateurDashboardComponent)
  },
  {
    path: 'cours',
    loadComponent: () =>
      import('./cours/formateur-cours.component').then(m => m.FormateurCoursComponent)
  }
];
