import { Component, inject, OnInit, signal, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { EtudiantService } from '../../../core/services/etudiant.service';
import { Stage } from '../../../core/models/stage.model';

const STATUT_LABELS: Record<string, string> = {
  EN_ATTENTE: 'En attente',
  EN_COURS:   'En cours',
  TERMINE:    'Terminé',
  VALIDE:     'Validé',
};
const STATUT_COLORS: Record<string, string> = {
  EN_ATTENTE: '#ff9800',
  EN_COURS:   '#2196f3',
  TERMINE:    '#9c27b0',
  VALIDE:     '#4caf50',
};
const TYPE_LABELS: Record<string, string> = {
  AUTO_EMPLOI:      'Auto-emploi',
  EMPLOI_SALARIE:   'Emploi salarié',
  POURSUITE_ETUDES: "Poursuite d'études",
  NON_RENSEIGNE:    'Non renseigné',
};

@Component({
  selector: 'app-stage-detail-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title style="display:flex;align-items:center;gap:8px">
      <mat-icon>work</mat-icon> Détail du stage
    </h2>
    <mat-dialog-content style="min-width:380px;padding-top:8px">
      <div class="detail-grid">
        <div class="detail-item">
          <span class="label">Entreprise</span>
          <span class="value">{{ data.entreprise || '—' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Sujet</span>
          <span class="value">{{ data.sujet || '—' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Début</span>
          <span class="value">{{ data.dateDebut | date:'dd/MM/yyyy' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Fin</span>
          <span class="value">{{ data.dateFin | date:'dd/MM/yyyy' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">Statut</span>
          <span class="value">
            <span [style.background]="statutColor"
                  style="color:#fff;padding:2px 10px;border-radius:12px;font-size:13px">
              {{ statutLabel }}
            </span>
          </span>
        </div>
        @if (data.typeInsertion) {
          <div class="detail-item">
            <span class="label">Type d'insertion</span>
            <span class="value">{{ typeLabel }}</span>
          </div>
        }
        @if (data.partenaire?.raisonSociale) {
          <div class="detail-item">
            <span class="label">Partenaire</span>
            <span class="value">{{ data.partenaire!.raisonSociale }}</span>
          </div>
        }
        @if (data.registreContact) {
          <div class="detail-item">
            <span class="label">Contact</span>
            <span class="value">{{ data.registreContact }}</span>
          </div>
        }
        @if (data.bilan) {
          <div class="detail-item full">
            <span class="label">Bilan</span>
            <span class="value">{{ data.bilan }}</span>
          </div>
        }
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Fermer</button>
    </mat-dialog-actions>
    <style>
      .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 28px; }
      .detail-item { display: flex; flex-direction: column; gap: 2px; }
      .detail-item.full { grid-column: 1 / -1; }
      .label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: .5px; }
      .value { font-size: 15px; color: #222; }
    </style>
  `
})
export class StageDetailDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<StageDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Stage
  ) {}

  get statutLabel() { return STATUT_LABELS[this.data.statut!] ?? this.data.statut ?? '—'; }
  get statutColor() { return STATUT_COLORS[this.data.statut!] ?? '#888'; }
  get typeLabel()   { return TYPE_LABELS[this.data.typeInsertion!] ?? this.data.typeInsertion ?? '—'; }
}

@Component({
  selector: 'app-etudiant-stages',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatSnackBarModule,
    HeaderComponent, SidebarComponent, DataTableComponent
  ],
  templateUrl: './etudiant-stages.component.html'
})
export class EtudiantStagesComponent implements OnInit {
  private etudiantService = inject(EtudiantService);
  private snackBar        = inject(MatSnackBar);
  private dialog          = inject(MatDialog);

  stages  = signal<Stage[]>([]);
  loading = signal(true);
  erreur  = signal<string | null>(null);

  readonly readonlyActions: ('view' | 'edit' | 'delete')[] = ['view'];

  columns = [
    { key: 'entreprise', label: 'Entreprise' },
    { key: 'sujet',      label: 'Sujet' },
    { key: 'dateDebut',  label: 'Début',  format: (v: string) => v ?? '—' },
    { key: 'dateFin',    label: 'Fin',    format: (v: string) => v ?? 'En cours' },
    { key: 'statut',     label: 'Statut', format: (v: string) => STATUT_LABELS[v] ?? v }
  ];

  ngOnInit(): void {
    const raw = localStorage.getItem('uchk_user');
    if (!raw) {
      this.erreur.set('Session introuvable — veuillez vous reconnecter.');
      this.loading.set(false);
      return;
    }

    const user = JSON.parse(raw) as { id?: number };
    if (!user.id) {
      this.erreur.set('Identifiant utilisateur manquant — veuillez vous reconnecter.');
      this.loading.set(false);
      return;
    }

    this.etudiantService.getStages(user.id).subscribe({
      next: data => {
        this.stages.set(Array.isArray(data) ? data : []);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const msg = err.status === 0
          ? 'Impossible de joindre le serveur (backend arrêté ?)'
          : `Erreur ${err.status} lors du chargement des stages`;
        this.erreur.set(msg);
        this.snackBar.open(msg, 'Fermer', { duration: 6000 });
        this.loading.set(false);
      }
    });
  }

  onViewStage(stage: Stage): void {
    this.dialog.open(StageDetailDialogComponent, {
      data: stage,
      width: '520px'
    });
  }
}
