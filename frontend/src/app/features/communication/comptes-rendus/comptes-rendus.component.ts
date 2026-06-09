import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { CommunicationService } from '../../../core/services/communication.service';
import { CompteRendu, TypeReunionEnum } from '../../../core/models/compte-rendu.model';
import { ComptesRendusDialogComponent } from './comptes-rendus-dialog.component';
import { ComptesRendusDetailComponent } from './comptes-rendus-detail.component';

@Component({
  selector: 'app-comptes-rendus',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatSelectModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule, MatTooltipModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './comptes-rendus.component.html'
})
export class ComptesRendusComponent implements OnInit {
  private communicationService = inject(CommunicationService);
  private snackBar = inject(MatSnackBar);
  private dialog   = inject(MatDialog);

  compteRendus = signal<CompteRendu[]>([]);
  loading      = signal(true);
  filtreType: TypeReunionEnum | undefined = undefined;

  types: TypeReunionEnum[] = ['REUNION', 'RENCONTRE', 'SEMINAIRE', 'WEBINAIRE', 'CONSEIL_UNIVERSITE'];
  displayedCols = ['type', 'titre', 'dateReunion', 'lieu', 'statut', 'actions'];

  typeLabels: Record<string, string> = {
    REUNION:            'Réunion',
    RENCONTRE:          'Rencontre',
    SEMINAIRE:          'Séminaire',
    WEBINAIRE:          'Webinaire',
    CONSEIL_UNIVERSITE: 'Conseil Université'
  };

  statutLabels: Record<string, string> = {
    BROUILLON: 'Brouillon',
    VALIDE:    'Validé',
    ARCHIVE:   'Archivé'
  };

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.communicationService.findAll(this.filtreType).subscribe({
      next: data => { this.compteRendus.set(data); this.loading.set(false); },
      error: ()  => { this.snackBar.open('Erreur chargement', 'Fermer', { duration: 3000 }); this.loading.set(false); }
    });
  }

  openCreate(): void {
    const ref = this.dialog.open(ComptesRendusDialogComponent, { width: '580px', data: {} });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.communicationService.create(result).subscribe({
        next: () => { this.snackBar.open('Compte rendu créé', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur création', 'Fermer', { duration: 3000 })
      });
    });
  }

  openView(cr: CompteRendu): void {
    this.dialog.open(ComptesRendusDetailComponent, { width: '600px', data: cr });
  }

  openEdit(cr: CompteRendu): void {
    const ref = this.dialog.open(ComptesRendusDialogComponent, { width: '580px', data: { compteRendu: cr } });
    ref.afterClosed().subscribe(result => {
      if (!result) return;
      this.communicationService.update(cr.id, result).subscribe({
        next: () => { this.snackBar.open('Compte rendu mis à jour', 'Fermer', { duration: 2000 }); this.load(); },
        error: ()  => this.snackBar.open('Erreur modification', 'Fermer', { duration: 3000 })
      });
    });
  }

  delete(cr: CompteRendu): void {
    if (!confirm(`Supprimer "${cr.titre}" ?`)) return;
    this.communicationService.delete(cr.id).subscribe({
      next: () => { this.snackBar.open('Compte rendu supprimé', 'Fermer', { duration: 2000 }); this.load(); },
      error: ()  => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  labelType(type?: string): string {
    return type ? (this.typeLabels[type] ?? type) : '—';
  }

  labelStatut(statut?: string): string {
    return statut ? (this.statutLabels[statut] ?? statut) : '—';
  }

  formatDate(raw?: string): string {
    if (!raw) return '—';
    const d = new Date(raw);
    if (isNaN(d.getTime())) return raw;
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }
}
