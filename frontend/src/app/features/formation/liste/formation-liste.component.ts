import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { FormationService } from '../../../core/services/formation.service';
import { Formation } from '../../../core/models/formation.model';
import { FormationDialogComponent } from './formation-dialog.component';

@Component({
  selector: 'app-formation-liste',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule, MatChipsModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './formation-liste.component.html'
})
export class FormationListeComponent implements OnInit {
  private formationService = inject(FormationService);
  private snackBar         = inject(MatSnackBar);
  private dialog           = inject(MatDialog);
  private router           = inject(Router);

  formations   = signal<Formation[]>([]);
  loading      = signal(true);

  displayedCols = ['intitule', 'type', 'niveau', 'dateDebut', 'dateFin', 'effectif', 'statut', 'actions'];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.formationService.findAll().subscribe({
      next: data => { this.formations.set(data); this.loading.set(false); },
      error: ()   => { this.snackBar.open('Erreur chargement formations', 'Fermer', { duration: 3000 }); this.loading.set(false); }
    });
  }

  openCreate(): void {
    const ref = this.dialog.open(FormationDialogComponent, { width: '580px', data: {} });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.formationService.create(result).subscribe({
        next: () => { this.snackBar.open('Formation créée', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur création', 'Fermer', { duration: 3000 })
      });
    });
  }

  openEdit(f: Formation): void {
    const ref = this.dialog.open(FormationDialogComponent, { width: '580px', data: { formation: f } });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.formationService.update(f.id, result).subscribe({
        next: () => { this.snackBar.open('Formation mise à jour', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur modification', 'Fermer', { duration: 3000 })
      });
    });
  }

  openDetail(f: Formation): void {
    this.router.navigate(['/formation/detail', f.id]);
  }

  delete(f: Formation): void {
    if (!confirm(`Supprimer la formation "${f.intitule}" ?`)) return;
    this.formationService.delete(f.id).subscribe({
      next: () => { this.snackBar.open('Formation supprimée', 'Fermer', { duration: 2000 }); this.load(); },
      error: ()  => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  effectif(f: Formation): number {
    return (f.nbFormesH ?? 0) + (f.nbFormesF ?? 0);
  }

  isActive(f: Formation): boolean {
    if (!f.dateFin) return true;
    return new Date(f.dateFin) >= new Date();
  }
}
