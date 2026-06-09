import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { forkJoin } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AdminService, Formateur } from '../../../core/services/admin.service';
import { EtudiantService } from '../../../core/services/etudiant.service';
import { Etudiant } from '../../../core/models/etudiant.model';

@Component({
  selector: 'app-admin-rh',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatTableModule, MatTabsModule, MatIconModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatChipsModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-rh.component.html'
})
export class AdminRhComponent implements OnInit {
  private adminSvc    = inject(AdminService);
  private etudiantSvc = inject(EtudiantService);
  private snackBar    = inject(MatSnackBar);

  loading    = signal(true);
  formateurs = signal<Formateur[]>([]);
  etudiants  = signal<Etudiant[]>([]);

  formateurCols = ['nom', 'prenom', 'email', 'typeFormateur', 'specialite', 'grade'];
  etudiantCols  = ['ine', 'nom', 'prenom', 'promo', 'anneeDebut', 'anneeSortie'];

  ngOnInit(): void {
    forkJoin({
      formateurs: this.adminSvc.getFormateurs(),
      etudiants:  this.etudiantSvc.findAll(0, 200)
    }).subscribe({
      next: ({ formateurs, etudiants }) => {
        this.formateurs.set(formateurs);
        this.etudiants.set(etudiants.content ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Erreur chargement des dossiers RH', 'Fermer', { duration: 4000 });
        this.loading.set(false);
      }
    });
  }

  labelType(type?: string): string {
    const map: Record<string, string> = {
      ENSEIGNANT: 'Enseignant',
      ENSEIGNANT_ASSOCIE: 'Enseignant associé',
      TUTEUR: 'Tuteur'
    };
    return type ? (map[type] ?? type) : '—';
  }
}
