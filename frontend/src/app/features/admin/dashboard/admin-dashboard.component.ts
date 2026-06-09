import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { forkJoin } from 'rxjs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AdminService, StatsGlobales } from '../../../core/services/admin.service';
import { Courrier } from '../../../core/models/courrier.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatCardModule, MatIconModule, MatButtonModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatTableModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private snackBar     = inject(MatSnackBar);

  loading      = signal(true);
  stats        = signal<StatsGlobales | null>(null);
  courriers    = signal<Courrier[]>([]);
  courrierCols = ['dateCourrier', 'sens', 'objet', 'statut'];

  ngOnInit(): void {
    forkJoin({
      stats:    this.adminService.getStats(),
      courriers: this.adminService.getCourriers(),
    }).subscribe({
      next: ({ stats, courriers }) => {
        this.stats.set(stats);
        this.courriers.set(
          [...courriers]
            .sort((a, b) => (b.dateCourrier ?? '').localeCompare(a.dateCourrier ?? ''))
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
