import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Utilisateur, RoleEnum } from '../../../core/models/utilisateur.model';

@Component({
  selector: 'app-admin-utilisateurs-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatSlideToggleModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.utilisateur ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur' }}</h2>
    <mat-dialog-content>

      <div class="row">
        <mat-form-field appearance="outline" class="half">
          <mat-label>Nom</mat-label>
          <input matInput [(ngModel)]="form.nom" required />
        </mat-form-field>

        <mat-form-field appearance="outline" class="half">
          <mat-label>Prénom</mat-label>
          <input matInput [(ngModel)]="form.prenom" required />
        </mat-form-field>
      </div>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Email</mat-label>
        <input matInput [(ngModel)]="form.email" type="email" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>{{ data.utilisateur ? 'Nouveau mot de passe (laisser vide = inchangé)' : 'Mot de passe' }}</mat-label>
        <input matInput [(ngModel)]="form.motDePasse" type="password"
               [required]="!data.utilisateur" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Rôle</mat-label>
        <mat-select [(ngModel)]="form.role" required>
          @for (r of roles; track r.value) {
            <mat-option [value]="r.value">{{ r.label }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <div style="margin-top: 8px">
        <mat-slide-toggle [(ngModel)]="form.actif" color="primary">
          Compte actif
        </mat-slide-toggle>
      </div>

    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary"
              [disabled]="!form.nom || !form.prenom || !form.email || !form.role || (!data.utilisateur && !form.motDePasse)"
              (click)="submit()">
        {{ data.utilisateur ? 'Enregistrer' : 'Créer' }}
      </button>
    </mat-dialog-actions>

    <style>
      mat-dialog-content { display: flex; flex-direction: column; min-width: 480px; gap: 0; }
      .full  { width: 100%; margin-bottom: 4px; }
      .row   { display: flex; gap: 12px; width: 100%; }
      .half  { flex: 1; margin-bottom: 4px; }
    </style>
  `
})
export class AdminUtilisateursDialogComponent {
  dialogRef = inject(MatDialogRef<AdminUtilisateursDialogComponent>);
  data      = inject<{ utilisateur?: Utilisateur }>(MAT_DIALOG_DATA);

  roles: { value: RoleEnum; label: string }[] = [
    { value: 'ADMIN',              label: 'Administrateur' },
    { value: 'ENSEIGNANT',         label: 'Enseignant' },
    { value: 'ENSEIGNANT_ASSOCIE', label: 'Enseignant associé' },
    { value: 'TUTEUR',             label: 'Tuteur' },
    { value: 'ETUDIANT',           label: 'Étudiant' },
    { value: 'APPUI_INSERTION',    label: 'Appui insertion' },
  ];

  form: Partial<Utilisateur> & { motDePasse?: string } = this.data.utilisateur
    ? { ...this.data.utilisateur, motDePasse: '' }
    : { nom: '', prenom: '', email: '', motDePasse: '', role: undefined, actif: true };

  submit(): void {
    const payload = { ...this.form };
    if (!payload.motDePasse) delete payload.motDePasse;
    this.dialogRef.close(payload);
  }
}
