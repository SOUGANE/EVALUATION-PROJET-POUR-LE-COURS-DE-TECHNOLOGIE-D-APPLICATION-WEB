import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { forkJoin } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { InsertionService, StatsInsertion } from '../../../core/services/insertion.service';
import { Stage } from '../../../core/models/stage.model';

@Component({
  selector: 'app-insertion-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatIconModule, MatProgressBarModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatTableModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './insertion-dashboard.component.html'
})
export class InsertionDashboardComponent implements OnInit {
  private insertionSvc = inject(InsertionService);
  private snackBar     = inject(MatSnackBar);

  loading   = signal(true);
  stats     = signal<StatsInsertion | null>(null);
  stages    = signal<Stage[]>([]);
  stagesCols = ['etudiantId', 'entreprise', 'dateDebut', 'statut'];

  tauxValidation(): number {
    const s = this.stats();
    if (!s) return 0;
    return s.tauxValidation ?? 0;
  }

  ngOnInit(): void {
    forkJoin({
      stats:  this.insertionSvc.getStats(),
      stages: this.insertionSvc.findAllStages(),
    }).subscribe({
      next: ({ stats, stages }) => {
        this.stats.set(stats);
        this.stages.set(
          [...stages]
            .sort((a, b) => (b.dateDebut ?? '').localeCompare(a.dateDebut ?? ''))
            .slice(0, 5)
        );
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Erreur lors du chargement des données', 'Fermer', { duration: 4000 });
        this.loading.set(false);
      }
    });
  }
}
