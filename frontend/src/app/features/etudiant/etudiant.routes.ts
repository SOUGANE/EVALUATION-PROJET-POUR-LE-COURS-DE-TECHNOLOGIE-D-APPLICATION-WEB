import { Routes } from '@angular/router';

export const ETUDIANT_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/etudiant-dashboard.component').then(m => m.EtudiantDashboardComponent)
  },
  {
    path: 'notes',
    loadComponent: () =>
      import('./notes/etudiant-notes.component').then(m => m.EtudiantNotesComponent)
  },
  {
    path: 'stages',
    loadComponent: () =>
      import('./stages/etudiant-stages.component').then(m => m.EtudiantStagesComponent)
  },
  {
    path: 'cours',
    loadComponent: () =>
      import('./cours/etudiant-cours.component').then(m => m.EtudiantCoursComponent)
  }
];
