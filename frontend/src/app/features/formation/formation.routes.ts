import { Routes } from '@angular/router';

export const FORMATION_ROUTES: Routes = [
  { path: '', redirectTo: 'liste', pathMatch: 'full' },
  {
    path: 'liste',
    loadComponent: () =>
      import('./liste/formation-liste.component').then(m => m.FormationListeComponent)
  },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('./detail/formation-detail.component').then(m => m.FormationDetailComponent)
  }
];
