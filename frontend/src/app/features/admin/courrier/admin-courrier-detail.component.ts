import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Courrier } from '../../../core/models/courrier.model';

@Component({
  selector: 'app-admin-courrier-detail',
  standalone: true,
  imports: [CommonModule, DatePipe, MatDialogModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <h2 mat-dialog-title>
      <mat-icon style="vertical-align:middle;margin-right:8px">mail</mat-icon>
      Détail du courrier
    </h2>
    <mat-dialog-content>
      <div class="grid">
        <div class="field"><span class="label">N° enregistrement</span><span>{{ c.numeroEnregistrement ?? '—' }}</span></div>
        <div class="field"><span class="label">Sens</span>
          <span class="chip" [class.arrive]="c.sens==='ARRIVE'" [class.depart]="c.sens==='DEPART'">
            {{ c.sens === 'ARRIVE' ? 'Arrivée' : 'Départ' }}
          </span>
        </div>
        <div class="field full"><span class="label">Objet</span><span>{{ c.objet }}</span></div>
        <div class="field"><span class="label">Expéditeur</span><span>{{ c.expediteur ?? '—' }}</span></div>
        <div class="field"><span class="label">Destinataire</span><span>{{ c.destinataire ?? '—' }}</span></div>
        <div class="field"><span class="label">Date</span><span>{{ c.dateCourrier | date:'dd/MM/yyyy' }}</span></div>
        <div class="field"><span class="label">Statut</span><span>{{ c.statut ?? '—' }}</span></div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button (click)="dialogRef.close()">Fermer</button>
    </mat-dialog-actions>

    <style>
      .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; min-width: 480px; }
      .field { display: flex; flex-direction: column; gap: 4px; }
      .full { grid-column: 1 / -1; }
      .label { font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; }
      .chip { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
      .arrive { background: #e3f2fd; color: #1565c0; }
      .depart { background: #fce4ec; color: #c62828; }
    </style>
  `
})
export class AdminCourrierDetailComponent {
  dialogRef = inject(MatDialogRef<AdminCourrierDetailComponent>);
  c         = inject<Courrier>(MAT_DIALOG_DATA);
}
