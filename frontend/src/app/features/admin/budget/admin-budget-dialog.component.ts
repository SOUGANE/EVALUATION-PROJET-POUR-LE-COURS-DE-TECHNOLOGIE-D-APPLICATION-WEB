import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { BudgetLigne } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-budget-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.ligne ? 'Modifier la ligne' : 'Nouvelle ligne budgétaire' }}</h2>
    <mat-dialog-content>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Année</mat-label>
        <input matInput type="number" [(ngModel)]="form.annee" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Catégorie</mat-label>
        <input matInput [(ngModel)]="form.categorie" placeholder="Ex : Fonctionnement pédagogique" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Montant prévisionnel (FCFA)</mat-label>
        <input matInput type="number" [(ngModel)]="form.montantPrevisionnel" min="0" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Montant réalisé (FCFA)</mat-label>
        <input matInput type="number" [(ngModel)]="form.montantRealise" min="0" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Statut</mat-label>
        <mat-select [(ngModel)]="form.statut">
          <mat-option value="EN_COURS">En cours</mat-option>
          <mat-option value="REALISE">Réalisé</mat-option>
          <mat-option value="ANNULE">Annulé</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Note d'orientation</mat-label>
        <textarea matInput [(ngModel)]="form.noteOrientation" rows="3"></textarea>
      </mat-form-field>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.categorie || !form.annee || form.montantPrevisionnel == null"
              (click)="submit()">
        {{ data.ligne ? 'Enregistrer' : 'Créer' }}
      </button>
    </mat-dialog-actions>

    <style>
      .full { width: 100%; margin-bottom: 8px; }
      mat-dialog-content { display: flex; flex-direction: column; min-width: 460px; }
    </style>
  `
})
export class AdminBudgetDialogComponent {
  dialogRef = inject(MatDialogRef<AdminBudgetDialogComponent>);
  data      = inject<{ ligne?: BudgetLigne; annee: number; adminId: number }>(MAT_DIALOG_DATA);

  form: Partial<BudgetLigne> = this.data.ligne
    ? { ...this.data.ligne }
    : { annee: this.data.annee, categorie: '', montantPrevisionnel: 0, montantRealise: 0, statut: 'EN_COURS', noteOrientation: '' };

  submit(): void {
    this.dialogRef.close({ ...this.form, administrateur: { id: this.data.adminId } });
  }
}
