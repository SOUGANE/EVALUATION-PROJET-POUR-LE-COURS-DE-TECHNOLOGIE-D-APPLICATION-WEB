import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Courrier, SensCourrierEnum } from '../../../core/models/courrier.model';

@Component({
  selector: 'app-admin-courrier-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.courrier ? 'Modifier le courrier' : 'Nouveau courrier' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Sens</mat-label>
        <mat-select [(ngModel)]="form.sens" required>
          <mat-option value="ARRIVE">Arrivée</mat-option>
          <mat-option value="DEPART">Départ</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Numéro d'enregistrement</mat-label>
        <input matInput [(ngModel)]="form.numeroEnregistrement" placeholder="Ex : ARR-2026-001" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Objet</mat-label>
        <textarea matInput [(ngModel)]="form.objet" rows="3" required></textarea>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Expéditeur</mat-label>
        <input matInput [(ngModel)]="form.expediteur" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Destinataire</mat-label>
        <input matInput [(ngModel)]="form.destinataire" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Date</mat-label>
        <input matInput [(ngModel)]="form.dateCourrier" type="date" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Statut</mat-label>
        <mat-select [(ngModel)]="form.statut">
          <mat-option value="EN_ATTENTE">En attente</mat-option>
          <mat-option value="TRAITE">Traité</mat-option>
          <mat-option value="ENVOYE">Envoyé</mat-option>
          <mat-option value="ARCHIVE">Archivé</mat-option>
        </mat-select>
      </mat-form-field>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.sens || !form.objet || !form.numeroEnregistrement"
              (click)="submit()">
        {{ data.courrier ? 'Enregistrer' : 'Créer' }}
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 480px; }
    </style>
  `
})
export class AdminCourrierDialogComponent {
  dialogRef = inject(MatDialogRef<AdminCourrierDialogComponent>);
  data      = inject<{ courrier?: Courrier }>(MAT_DIALOG_DATA);

  form: Partial<Courrier> = this.data.courrier
    ? { ...this.data.courrier }
    : { sens: undefined, objet: '', numeroEnregistrement: '', expediteur: '', destinataire: '', dateCourrier: '', statut: 'EN_ATTENTE' };

  submit(): void {
    this.dialogRef.close(this.form);
  }
}
