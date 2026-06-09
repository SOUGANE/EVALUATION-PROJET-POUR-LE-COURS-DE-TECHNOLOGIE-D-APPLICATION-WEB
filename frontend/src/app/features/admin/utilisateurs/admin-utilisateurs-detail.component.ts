import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Utilisateur } from '../../../core/models/utilisateur.model';

const ROLE_LABELS: Record<string, string> = {
  ADMIN:              'Administrateur',
  ENSEIGNANT:         'Enseignant',
  ENSEIGNANT_ASSOCIE: 'Enseignant associé',
  TUTEUR:             'Tuteur',
  ETUDIANT:           'Étudiant',
  APPUI_INSERTION:    'Appui insertion',
};

@Component({
  selector: 'app-admin-utilisateurs-detail',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ u.prenom }} {{ u.nom }}</h2>
    <mat-dialog-content>
      <table class="detail-table">
        <tr><th>Nom</th>        <td>{{ u.nom }}</td></tr>
        <tr><th>Prénom</th>     <td>{{ u.prenom }}</td></tr>
        <tr><th>Email</th>      <td>{{ u.email }}</td></tr>
        <tr><th>Rôle</th>       <td>
          <span class="badge role-{{ u.role }}">{{ roleLabel(u.role) }}</span>
        </td></tr>
        <tr><th>Statut</th>     <td>
          <span class="badge" [class.actif]="u.actif" [class.inactif]="!u.actif">
            {{ u.actif ? 'Actif' : 'Inactif' }}
          </span>
        </td></tr>
        <tr><th>Créé le</th>    <td>{{ formatDate(u.dateCreation) }}</td></tr>
      </table>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" (click)="dialogRef.close()">Fermer</button>
    </mat-dialog-actions>

    <style>
      .detail-table { width: 100%; border-collapse: collapse; min-width: 380px; }
      .detail-table th { text-align: left; padding: 10px 16px 10px 0; color: #555; font-weight: 500; width: 35%; }
      .detail-table td { padding: 10px 0; }
      .badge { padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; display: inline-block; }
      .actif   { background: #e8f5e9; color: #2e7d32; }
      .inactif { background: #fce4ec; color: #c62828; }
      .role-ADMIN              { background: #fce4ec; color: #880e4f; }
      .role-ENSEIGNANT         { background: #e3f2fd; color: #0d47a1; }
      .role-ENSEIGNANT_ASSOCIE { background: #e8f5e9; color: #1b5e20; }
      .role-TUTEUR             { background: #fff3e0; color: #e65100; }
      .role-ETUDIANT           { background: #f3e5f5; color: #4a148c; }
      .role-APPUI_INSERTION    { background: #e0f7fa; color: #006064; }
    </style>
  `
})
export class AdminUtilisateursDetailComponent {
  dialogRef = inject(MatDialogRef<AdminUtilisateursDetailComponent>);
  u         = inject<Utilisateur>(MAT_DIALOG_DATA);

  roleLabel(role?: string): string {
    return role ? (ROLE_LABELS[role] ?? role) : '—';
  }

  formatDate(raw?: string): string {
    if (!raw) return '—';
    const d = new Date(raw);
    return isNaN(d.getTime()) ? raw : d.toLocaleDateString('fr-FR', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
  }
}
