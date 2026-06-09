import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AdminService } from '../../../core/services/admin.service';
import { Utilisateur } from '../../../core/models/utilisateur.model';
import { AdminUtilisateursDialogComponent } from './admin-utilisateurs-dialog.component';
import { AdminUtilisateursDetailComponent } from './admin-utilisateurs-detail.component';

const ROLE_LABELS: Record<string, string> = {
  ADMIN:              'Administrateur',
  ENSEIGNANT:         'Enseignant',
  ENSEIGNANT_ASSOCIE: 'Enseignant associé',
  TUTEUR:             'Tuteur',
  ETUDIANT:           'Étudiant',
  APPUI_INSERTION:    'Appui insertion',
};

@Component({
  selector: 'app-admin-utilisateurs',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule, MatTooltipModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-utilisateurs.component.html'
})
export class AdminUtilisateursComponent implements OnInit {
  private adminService = inject(AdminService);
  private snackBar     = inject(MatSnackBar);
  private dialog       = inject(MatDialog);

  utilisateurs     = signal<Utilisateur[]>([]);
  utilisateursFiltres = signal<Utilisateur[]>([]);
  loading          = signal(true);
  recherche        = '';

  displayedCols = ['nom', 'prenom', 'email', 'role', 'actif', 'actions'];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.adminService.getUtilisateurs().subscribe({
      next: data => {
        this.utilisateurs.set(data);
        this.filtrer();
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Erreur chargement des utilisateurs', 'Fermer', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  filtrer(): void {
    const q = this.recherche.toLowerCase().trim();
    if (!q) {
      this.utilisateursFiltres.set(this.utilisateurs());
      return;
    }
    this.utilisateursFiltres.set(
      this.utilisateurs().filter(u =>
        u.nom?.toLowerCase().includes(q) ||
        u.prenom?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        this.labelRole(u.role).toLowerCase().includes(q)
      )
    );
  }

  openCreate(): void {
    const ref = this.dialog.open(AdminUtilisateursDialogComponent, { width: '560px', data: {} });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.createUtilisateur(result).subscribe({
        next: () => { this.snackBar.open('Utilisateur créé', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur création', 'Fermer', { duration: 3000 })
      });
    });
  }

  openView(u: Utilisateur): void {
    this.dialog.open(AdminUtilisateursDetailComponent, { width: '480px', data: u });
  }

  openEdit(u: Utilisateur): void {
    const ref = this.dialog.open(AdminUtilisateursDialogComponent, { width: '560px', data: { utilisateur: u } });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.updateUtilisateur(u.id, result).subscribe({
        next: () => { this.snackBar.open('Utilisateur mis à jour', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur modification', 'Fermer', { duration: 3000 })
      });
    });
  }

  delete(u: Utilisateur): void {
    if (!confirm(`Supprimer l'utilisateur "${u.prenom} ${u.nom}" ?`)) return;
    this.adminService.deleteUtilisateur(u.id).subscribe({
      next: () => { this.snackBar.open('Utilisateur supprimé', 'Fermer', { duration: 2000 }); this.load(); },
      error: ()  => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  labelRole(role?: string): string {
    return role ? (ROLE_LABELS[role] ?? role) : '—';
  }
}
