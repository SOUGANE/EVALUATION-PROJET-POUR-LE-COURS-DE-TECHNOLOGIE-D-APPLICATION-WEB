import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { EtudiantService } from '../../../core/services/etudiant.service';
import { Note } from '../../../core/models/note.model';

const EVAL_LABELS: Record<string, string> = {
  DEVOIR:       'Devoir',
  EXAMEN_FINAL: 'Examen final',
  EXAMEN_BLANC: 'Examen blanc',
  RATTRAPAGE:   'Rattrapage',
  TP:           'Travaux pratiques',
  PROJET:       'Projet',
};

@Component({
  selector: 'app-note-detail-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>Détail de la note</h2>
    <mat-dialog-content>
      <table style="width:100%; border-collapse: collapse; font-size: 14px;">
        <tr style="border-bottom: 1px solid #eee; padding: 8px 0;">
          <td style="padding: 10px 0; color: #666; width: 45%">Formation</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.formation?.intitule ?? '—' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Type d'évaluation</td>
          <td style="padding: 10px 0; font-weight: 500">{{ label(note.evaluation?.type) }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Note obtenue</td>
          <td style="padding: 10px 0; font-weight: 500; font-size: 18px;">{{ note.valeur ?? '—' }} / 20</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Mention</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.mention ?? '—' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Coefficient</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.coefficient ?? '—' }}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px 0; color: #666">Salle</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.evaluation?.salle ?? '—' }}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #666">Date de saisie</td>
          <td style="padding: 10px 0; font-weight: 500">{{ note.dateSaisie ?? '—' }}</td>
        </tr>
      </table>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Fermer</button>
    </mat-dialog-actions>
  `
})
export class NoteDetailDialogComponent {
  note: Note = inject(MAT_DIALOG_DATA);

  label(type?: string): string {
    return type ? (EVAL_LABELS[type] ?? type) : '—';
  }
}

@Component({
  selector: 'app-etudiant-notes',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatDialogModule, HeaderComponent, SidebarComponent, DataTableComponent],
  templateUrl: './etudiant-notes.component.html'
})
export class EtudiantNotesComponent implements OnInit {
  private etudiantService = inject(EtudiantService);
  private dialog          = inject(MatDialog);

  notes   = signal<Note[]>([]);
  loading = signal(true);

  readonly readonlyActions: ('view' | 'edit' | 'delete')[] = ['view'];

  columns = [
    { key: 'evaluation.formation.intitule', label: 'Formation' },
    { key: 'evaluation.type',               label: 'Évaluation',
      format: (v: string) => EVAL_LABELS[v] ?? v },
    { key: 'valeur',                        label: 'Note /20' },
    { key: 'mention',                       label: 'Mention' },
    { key: 'dateSaisie',                    label: 'Date' }
  ];

  ngOnInit(): void {
    const raw = localStorage.getItem('uchk_user');
    if (!raw) return;
    const user = JSON.parse(raw) as { id?: number };
    if (!user.id) { this.loading.set(false); return; }
    this.etudiantService.getNotes(user.id).subscribe({
      next: data => { this.notes.set(data); this.loading.set(false); },
      error: ()  => this.loading.set(false)
    });
  }

  onView(note: Note): void {
    this.dialog.open(NoteDetailDialogComponent, { data: note, width: '420px' });
  }
}
