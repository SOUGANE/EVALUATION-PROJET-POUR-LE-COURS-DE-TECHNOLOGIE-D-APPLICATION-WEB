import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CompteRendu, TypeReunionEnum } from '../../../core/models/compte-rendu.model';

@Component({
  selector: 'app-comptes-rendus-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.compteRendu ? 'Modifier le compte rendu' : 'Nouveau compte rendu' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Type</mat-label>
        <mat-select [(ngModel)]="form.type" required>
          @for (t of types; track t) {
            <mat-option [value]="t">{{ t }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Titre</mat-label>
        <input matInput [(ngModel)]="form.titre" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Date de réunion</mat-label>
        <input matInput [(ngModel)]="form.dateReunion" type="datetime-local" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Lieu</mat-label>
        <input matInput [(ngModel)]="form.lieu" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Contenu</mat-label>
        <textarea matInput [(ngModel)]="form.contenu" rows="5"></textarea>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Statut</mat-label>
        <mat-select [(ngModel)]="form.statut">
          <mat-option value="BROUILLON">Brouillon</mat-option>
          <mat-option value="VALIDE">Validé</mat-option>
          <mat-option value="ARCHIVE">Archivé</mat-option>
        </mat-select>
      </mat-form-field>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.type || !form.titre"
              (click)="submit()">
        {{ data.compteRendu ? 'Enregistrer' : 'Créer' }}
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 480px; }
    </style>
  `
})
export class ComptesRendusDialogComponent {
  dialogRef = inject(MatDialogRef<ComptesRendusDialogComponent>);
  data      = inject<{ compteRendu?: CompteRendu }>(MAT_DIALOG_DATA);

  types: TypeReunionEnum[] = ['REUNION', 'RENCONTRE', 'SEMINAIRE', 'WEBINAIRE', 'CONSEIL_UNIVERSITE'];

  form: Partial<CompteRendu> = this.data.compteRendu
    ? { ...this.data.compteRendu }
    : { type: undefined, titre: '', dateReunion: '', lieu: '', contenu: '', statut: 'BROUILLON' };

  submit(): void {
    this.dialogRef.close(this.form);
  }
}
