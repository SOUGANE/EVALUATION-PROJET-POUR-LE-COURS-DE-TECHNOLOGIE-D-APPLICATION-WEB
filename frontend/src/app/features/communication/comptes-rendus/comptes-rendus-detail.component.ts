import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CompteRendu } from '../../../core/models/compte-rendu.model';

@Component({
  selector: 'app-comptes-rendus-detail',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ cr.titre }}</h2>
    <mat-dialog-content>
      <table class="detail-table">
        <tr><th>Type</th><td>{{ cr.type }}</td></tr>
        <tr><th>Date</th><td>{{ cr.dateReunion | date:'dd/MM/yyyy HH:mm' }}</td></tr>
        <tr><th>Lieu</th><td>{{ cr.lieu || '—' }}</td></tr>
        <tr><th>Statut</th><td>{{ cr.statut }}</td></tr>
      </table>
      @if (cr.contenu) {
        <div class="contenu">
          <strong>Contenu :</strong>
          <p style="white-space: pre-wrap; margin-top: 8px;">{{ cr.contenu }}</p>
        </div>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" (click)="dialogRef.close()">Fermer</button>
    </mat-dialog-actions>

    <style>
      .detail-table { width: 100%; border-collapse: collapse; min-width: 420px; }
      .detail-table th { text-align: left; padding: 8px 16px 8px 0; color: #555; font-weight: 500; width: 35%; }
      .detail-table td { padding: 8px 0; }
      .contenu { margin-top: 16px; }
    </style>
  `
})
export class ComptesRendusDetailComponent {
  dialogRef = inject(MatDialogRef<ComptesRendusDetailComponent>);
  cr        = inject<CompteRendu>(MAT_DIALOG_DATA);
}
