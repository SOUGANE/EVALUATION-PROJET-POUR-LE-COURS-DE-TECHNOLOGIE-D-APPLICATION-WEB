import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Formation } from '../../../core/models/formation.model';

@Component({
  selector: 'app-formation-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.formation ? 'Modifier la formation' : 'Nouvelle formation' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Intitulé</mat-label>
        <input matInput [(ngModel)]="form.intitule" required />
      </mat-form-field>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select [(ngModel)]="form.type">
            <mat-option value="LICENCE">Licence</mat-option>
            <mat-option value="MASTER">Master</mat-option>
            <mat-option value="DOCTORAT">Doctorat</mat-option>
            <mat-option value="BTS">BTS</mat-option>
            <mat-option value="FORMATION_CONTINUE">Formation continue</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Niveau</mat-label>
          <mat-select [(ngModel)]="form.niveau">
            <mat-option value="BAC+2">BAC+2</mat-option>
            <mat-option value="BAC+3">BAC+3</mat-option>
            <mat-option value="BAC+5">BAC+5</mat-option>
            <mat-option value="BAC+8">BAC+8</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Date de début</mat-label>
          <input matInput type="date" [(ngModel)]="form.dateDebut" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Date de fin</mat-label>
          <input matInput type="date" [(ngModel)]="form.dateFin" />
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Formés H</mat-label>
          <input matInput type="number" [(ngModel)]="form.nbFormesH" min="0" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Formés F</mat-label>
          <input matInput type="number" [(ngModel)]="form.nbFormesF" min="0" />
        </mat-form-field>
      </div>

      <div class="row2">
        <mat-form-field appearance="outline">
          <mat-label>Financement (FCFA)</mat-label>
          <input matInput type="number" [(ngModel)]="form.montantFinancement" min="0" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Type de financement</mat-label>
          <mat-select [(ngModel)]="form.typeFinancement">
            <mat-option value="ETAT">État</mat-option>
            <mat-option value="PRIVE">Privé</mat-option>
            <mat-option value="MIXTE">Mixte</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.intitule"
              (click)="submit()">
        {{ data.formation ? 'Enregistrer' : 'Créer' }}
      </button>
    </mat-dialog-actions>

    <style>
      mat-dialog-content { display: flex; flex-direction: column; min-width: 520px; }
      .full { width: 100%; margin-bottom: 8px; }
      .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 8px; }
      .row2 mat-form-field { width: 100%; }
    </style>
  `
})
export class FormationDialogComponent {
  dialogRef = inject(MatDialogRef<FormationDialogComponent>);
  data      = inject<{ formation?: Formation }>(MAT_DIALOG_DATA);

  form: Partial<Formation> = this.data.formation
    ? { ...this.data.formation }
    : { intitule: '', type: '', niveau: '', dateDebut: '', dateFin: '', nbFormesH: 0, nbFormesF: 0, montantFinancement: 0, typeFinancement: 'ETAT' };

  submit(): void {
    this.dialogRef.close(this.form);
  }
}
