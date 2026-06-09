import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { forkJoin, of } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { FormationService } from '../../../core/services/formation.service';
import { Cours } from '../../../core/models/cours.model';
import { Evaluation } from '../../../core/models/evaluation.model';

interface PlanningEntry {
  matiere: string;
  date: string;
  heure: string;
  salle: string;
  formation: string;
}

@Component({
  selector: 'app-formateur-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatIconModule, MatBadgeModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatTableModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './formateur-dashboard.component.html'
})
export class FormateurDashboardComponent implements OnInit {
  private formationSvc = inject(FormationService);
  private snackBar     = inject(MatSnackBar);

  loading           = signal(true);
  nbCoursSemaine    = signal(0);
  nbEtudiantsSuivis = signal(0);
  nbEvalsACorreger  = signal(0);
  planning          = signal<PlanningEntry[]>([]);
  planningCols      = ['matiere', 'date', 'heure', 'salle', 'formation'];

  ngOnInit(): void {
    this.formationSvc.findAll().subscribe({
      next: formations => {
        const nbEtudiants = formations.reduce(
          (sum, f) => sum + (f.nbFormesH ?? 0) + (f.nbFormesF ?? 0), 0
        );
        this.nbEtudiantsSuivis.set(nbEtudiants);

        if (!formations.length) {
          this.loading.set(false);
          return;
        }

        const cours$  = forkJoin(formations.map(f => this.formationSvc.getCours(f.id)));
        const evals$  = forkJoin(formations.map(f => this.formationSvc.getEvaluations(f.id)));

        forkJoin({ coursArrays: cours$, evalsArrays: evals$ }).subscribe({
          next: ({ coursArrays, evalsArrays }) => {
            const allEvals: Evaluation[] = evalsArrays.flat();
            const { start, end } = this.weekBounds();

            const planning: PlanningEntry[] = [];
            coursArrays.forEach((coursList, fi) => {
              const formationName = formations[fi].intitule;
              coursList.forEach(c => {
                if (!c.dateHeure) return;
                const d = new Date(c.dateHeure);
                if (d >= start && d <= end) {
                  planning.push({
                    matiere: c.matiere ?? c.intitule,
                    date: d.toLocaleDateString('fr-FR'),
                    heure: d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                    salle: c.salle ?? '—',
                    formation: formationName,
                  });
                }
              });
            });

            this.nbCoursSemaine.set(planning.length);
            this.nbEvalsACorreger.set(allEvals.filter(e => e.statut !== 'CORRIGEE').length);
            this.planning.set(planning);
            this.loading.set(false);
          },
          error: () => {
            this.snackBar.open('Erreur lors du chargement des données', 'Fermer', { duration: 4000 });
            this.loading.set(false);
          }
        });
      },
      error: () => {
        this.snackBar.open('Erreur lors du chargement des formations', 'Fermer', { duration: 4000 });
        this.loading.set(false);
      }
    });
  }

  private weekBounds(): { start: Date; end: Date } {
    const now = new Date();
    const day = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);
    return { start: monday, end: sunday };
  }
}
