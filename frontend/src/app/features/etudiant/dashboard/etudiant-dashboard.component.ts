import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { forkJoin } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AuthService } from '../../../core/services/auth.service';
import { EtudiantService } from '../../../core/services/etudiant.service';
import { FormationService } from '../../../core/services/formation.service';
import { Note } from '../../../core/models/note.model';
import { Cours } from '../../../core/models/cours.model';
import { Evaluation } from '../../../core/models/evaluation.model';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-etudiant-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatIconModule, MatButtonModule,
    MatProgressBarModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatTableModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './etudiant-dashboard.component.html'
})
export class EtudiantDashboardComponent implements OnInit {
  private authService    = inject(AuthService);
  private etudiantSvc    = inject(EtudiantService);
  private formationSvc   = inject(FormationService);
  private snackBar       = inject(MatSnackBar);
  private http           = inject(HttpClient);

  user          = this.authService.getCurrentUser();
  loading       = signal(true);
  moyenne       = signal<number | null>(null);
  notes         = signal<Note[]>([]);
  prochainCours = signal<Cours | null>(null);
  prochaineEval = signal<Evaluation | null>(null);
  notesCols     = ['evaluation', 'note', 'mention'];

  ngOnInit(): void {
    const userId = this.user?.id;
    if (!userId) {
      this.loading.set(false);
      return;
    }

    forkJoin({
      moyenne:  this.etudiantSvc.getMoyenne(userId),
      notes:    this.etudiantSvc.getNotes(userId),
      etudiant: this.etudiantSvc.findById(userId),
    }).subscribe({
      next: ({ moyenne, notes, etudiant }) => {
        this.moyenne.set(moyenne);
        this.notes.set(
          [...notes]
            .sort((a, b) => (b.dateSaisie ?? '').localeCompare(a.dateSaisie ?? ''))
            .slice(0, 5)
        );

        const formationId = etudiant.formation?.id ?? etudiant.formationId;
        if (!formationId) {
          this.loading.set(false);
          return;
        }

        forkJoin({
          cours: this.formationSvc.getCours(formationId),
          evals: this.formationSvc.getEvaluations(formationId),
        }).subscribe({
          next: ({ cours, evals }) => {
            const now = new Date();
            const prochainCours = cours
              .filter(c => c.dateHeure && new Date(c.dateHeure) >= now)
              .sort((a, b) => new Date(a.dateHeure!).getTime() - new Date(b.dateHeure!).getTime())[0] ?? null;
            const prochaineEval = evals
              .filter(e => e.date && new Date(e.date) >= now)
              .sort((a, b) => new Date(a.date!).getTime() - new Date(b.date!).getTime())[0] ?? null;
            this.prochainCours.set(prochainCours);
            this.prochaineEval.set(prochaineEval);
            this.loading.set(false);
          },
          error: () => this.loading.set(false)
        });
      },
      error: () => {
        this.snackBar.open('Erreur lors du chargement des données', 'Fermer', { duration: 4000 });
        this.loading.set(false);
      }
    });
  }

  moyennePercent(): number {
    return ((this.moyenne() ?? 0) / 20) * 100;
  }

  getMention(note: Note): string {
    if (note.mention) return note.mention;
    const v = note.valeur;
    if (v === undefined) return '—';
    if (v >= 16) return 'Très bien';
    if (v >= 14) return 'Bien';
    if (v >= 12) return 'Assez bien';
    if (v >= 10) return 'Passable';
    return 'Insuffisant';
  }

  telechargerReleve(): void {
    const userId = this.user?.id;
    if (!userId) {
      this.snackBar.open('Identifiant utilisateur introuvable', 'Fermer', { duration: 3000 });
      return;
    }
    this.http.get(`${environment.apiUrl}/export/releve-notes/${userId}`, { responseType: 'blob' })
      .subscribe({
        next: blob => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `releve-notes-${userId}.pdf`;
          a.click();
          URL.revokeObjectURL(url);
        },
        error: () => this.snackBar.open('Erreur lors du téléchargement', 'Fermer', { duration: 4000 })
      });
  }
}
