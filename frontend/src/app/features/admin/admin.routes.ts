import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'courrier',
    loadComponent: () =>
      import('./courrier/admin-courrier.component').then(m => m.AdminCourrierComponent)
  },
  {
    path: 'budget',
    loadComponent: () =>
      import('./budget/admin-budget.component').then(m => m.AdminBudgetComponent)
  },
  {
    path: 'documents',
    loadComponent: () =>
      import('./documents/admin-documents.component').then(m => m.AdminDocumentsComponent)
  },
  {
    path: 'rh',
    loadComponent: () =>
      import('./rh/admin-rh.component').then(m => m.AdminRhComponent)
  },
  {
    path: 'utilisateurs',
    loadComponent: () =>
      import('./utilisateurs/admin-utilisateurs.component').then(m => m.AdminUtilisateursComponent)
  }
];
