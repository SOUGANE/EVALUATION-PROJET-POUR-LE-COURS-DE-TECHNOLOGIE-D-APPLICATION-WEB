import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { AdminService } from '../../../core/services/admin.service';
import { Courrier, SensCourrierEnum } from '../../../core/models/courrier.model';
import { AdminCourrierDialogComponent } from './admin-courrier-dialog.component';
import { AdminCourrierDetailComponent } from './admin-courrier-detail.component';

@Component({
  selector: 'app-admin-courrier',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatSelectModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatChipsModule,
    MatDialogModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-courrier.component.html'
})
export class AdminCourrierComponent implements OnInit {
  private adminService = inject(AdminService);
  private snackBar     = inject(MatSnackBar);
  private dialog       = inject(MatDialog);

  courriers  = signal<Courrier[]>([]);
  loading    = signal(true);
  filtreSens = signal<SensCourrierEnum | ''>('');

  displayedCols = ['numero', 'sens', 'objet', 'expediteur', 'destinataire', 'date', 'statut', 'actions'];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    const sens = this.filtreSens() as SensCourrierEnum | undefined;
    this.adminService.getCourriers(sens || undefined).subscribe({
      next: data => { this.courriers.set(data); this.loading.set(false); },
      error: ()   => { this.snackBar.open('Erreur chargement courriers', 'Fermer', { duration: 3000 }); this.loading.set(false); }
    });
  }

  onFiltreChange(value: SensCourrierEnum | ''): void {
    this.filtreSens.set(value);
    this.load();
  }

  openDetail(courrier: Courrier): void {
    this.dialog.open(AdminCourrierDetailComponent, { width: '560px', data: courrier });
  }

  openCreate(): void {
    const ref = this.dialog.open(AdminCourrierDialogComponent, { width: '560px', data: {} });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.createCourrier(result).subscribe({
        next: () => { this.snackBar.open('Courrier créé', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur création', 'Fermer', { duration: 3000 })
      });
    });
  }

  openEdit(courrier: Courrier): void {
    const ref = this.dialog.open(AdminCourrierDialogComponent, { width: '560px', data: { courrier } });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.adminService.updateCourrier(courrier.id, result).subscribe({
        next: () => { this.snackBar.open('Courrier mis à jour', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur modification', 'Fermer', { duration: 3000 })
      });
    });
  }

  delete(courrier: Courrier): void {
    if (!confirm(`Supprimer le courrier "${courrier.numeroEnregistrement}" ?`)) return;
    this.adminService.deleteCourrier(courrier.id).subscribe({
      next: () => { this.snackBar.open('Courrier supprimé', 'Fermer', { duration: 2000 }); this.load(); },
      error: ()  => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  labelStatut(statut?: string): string {
    const map: Record<string, string> = {
      EN_ATTENTE: 'En attente', TRAITE: 'Traité', ENVOYE: 'Envoyé', ARCHIVE: 'Archivé'
    };
    return statut ? (map[statut] ?? statut) : '—';
  }
}
