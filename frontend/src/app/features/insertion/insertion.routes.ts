import { Routes } from '@angular/router';

export const INSERTION_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/insertion-dashboard.component').then(m => m.InsertionDashboardComponent)
  },
  {
    path: 'stages',
    loadComponent: () =>
      import('./stages/insertion-stages.component').then(m => m.InsertionStagesComponent)
  }
];
