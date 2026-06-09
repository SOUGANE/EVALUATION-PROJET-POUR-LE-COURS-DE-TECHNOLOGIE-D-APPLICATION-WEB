import { Component, inject, OnInit, signal, computed } from '@angular/core';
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
import { MatChipsModule } from '@angular/material/chips';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AdminService, BudgetLigne } from '../../../core/services/admin.service';
import { AuthService } from '../../../core/services/auth.service';
import { AdminBudgetDialogComponent } from './admin-budget-dialog.component';

@Component({
  selector: 'app-admin-budget',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatDialogModule, MatChipsModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-budget.component.html'
})
export class AdminBudgetComponent implements OnInit {
  private adminService = inject(AdminService);
  private authService  = inject(AuthService);
  private snackBar     = inject(MatSnackBar);
  private dialog       = inject(MatDialog);

  lignes    = signal<BudgetLigne[]>([]);
  loading   = signal(true);
  annee     = signal(2025);
  anneeInput = 2025;

  displayedCols = ['categorie', 'previsionnel', 'realise', 'taux', 'statut', 'actions'];

  totalPrev    = computed(() => this.lignes().reduce((s, l) => s + (l.montantPrevisionnel ?? 0), 0));
  totalReal    = computed(() => this.lignes().reduce((s, l) => s + (l.montantRealise    ?? 0), 0));
  tauxExec     = computed(() => this.totalPrev() > 0 ? Math.round((this.totalReal() / this.totalPrev()) * 100) : 0);

  private get adminId(): number {
    return this.authService.getCurrentUser()?.id ?? 1;
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.adminService.getBudgetByAnnee(this.annee()).subscribe({
      next: data => { this.lignes.set(data); this.loading.set(false); },
      error: ()   => { this.snackBar.open('Erreur chargement budget', 'Fermer', { duration: 3000 }); this.loading.set(false); }
    });
  }

  charger(): void {
    this.annee.set(this.anneeInput);
    this.load();
  }

  taux(ligne: BudgetLigne): number {
    if (!ligne.montantPrevisionnel || ligne.montantPrevisionnel === 0) return 0;
    return Math.round(((ligne.montantRealise ?? 0) / ligne.montantPrevisionnel) * 100);
  }

  openCreate(): void {
    const ref = this.dialog.open(AdminBudgetDialogComponent, {
      width: '520px',
      data: { annee: this.annee(), adminId: this.adminId }
    });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.createBudgetLigne(result).subscribe({
        next: () => { this.snackBar.open('Ligne créée', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur création', 'Fermer', { duration: 3000 })
      });
    });
  }

  openEdit(ligne: BudgetLigne): void {
    const ref = this.dialog.open(AdminBudgetDialogComponent, {
      width: '520px',
      data: { ligne, annee: this.annee(), adminId: this.adminId }
    });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.updateBudgetLigne(ligne.id, result).subscribe({
        next: () => { this.snackBar.open('Ligne mise à jour', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur modification', 'Fermer', { duration: 3000 })
      });
    });
  }

  delete(ligne: BudgetLigne): void {
    if (!confirm(`Supprimer la ligne "${ligne.categorie}" ?`)) return;
    this.adminService.deleteBudgetLigne(ligne.id).subscribe({
      next: () => { this.snackBar.open('Ligne supprimée', 'Fermer', { duration: 2000 }); this.load(); },
      error: ()  => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  labelStatut(statut?: string): string {
    const map: Record<string, string> = { EN_COURS: 'En cours', REALISE: 'Réalisé', ANNULE: 'Annulé' };
    return statut ? (map[statut] ?? statut) : '—';
  }

  fmt(n?: number): string {
    return n != null ? n.toLocaleString('fr-FR') : '—';
  }
}
