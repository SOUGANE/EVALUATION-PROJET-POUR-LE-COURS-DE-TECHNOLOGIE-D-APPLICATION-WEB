import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { TypeDocEnum } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-document-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>Nouveau document</h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" class="full">
        <mat-label>Type</mat-label>
        <mat-select [(ngModel)]="form.type" required>
          @for (t of data.types; track t.value) {
            <mat-option [value]="t.value">{{ t.label }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Référence</mat-label>
        <input matInput [(ngModel)]="form.reference" placeholder="Ex : NSI-2026-001" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Niveau d'accès</mat-label>
        <mat-select [(ngModel)]="form.niveauAcces" required>
          <mat-option value="PUBLIC">Public</mat-option>
          <mat-option value="ADMINISTRATIF">Administratif</mat-option>
          <mat-option value="DIRECTION">Direction</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Chemin / URL du fichier</mat-label>
        <input matInput [(ngModel)]="form.cheminFichier" placeholder="/docs/mon_fichier.pdf" />
      </mat-form-field>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.type || !form.reference || !form.niveauAcces"
              (click)="submit()">
        Créer
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 420px; }
    </style>
  `
})
export class AdminDocumentDialogComponent {
  dialogRef = inject(MatDialogRef<AdminDocumentDialogComponent>);
  data      = inject<{ types: { value: TypeDocEnum; label: string }[] }>(MAT_DIALOG_DATA);

  form: {
    type: TypeDocEnum | null;
    reference: string;
    niveauAcces: string;
    cheminFichier: string;
    statut: string;
  } = {
    type: null,
    reference: '',
    niveauAcces: '',
    cheminFichier: '',
    statut: 'ACTIF'
  };

  submit(): void {
    this.dialogRef.close({ ...this.form, dateCreation: new Date().toISOString().split('T')[0] });
  }
}
