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
import { AdminService, Document, TypeDocEnum } from '../../../core/services/admin.service';
import { AdminDocumentDialogComponent } from './admin-document-dialog.component';

@Component({
  selector: 'app-admin-documents',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatSelectModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatChipsModule,
    MatDialogModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './admin-documents.component.html'
})
export class AdminDocumentsComponent implements OnInit {
  private adminService = inject(AdminService);
  private snackBar     = inject(MatSnackBar);
  private dialog       = inject(MatDialog);

  loading   = signal(true);
  documents = signal<Document[]>([]);
  filtre    = signal<TypeDocEnum | ''>('');

  readonly types: { value: TypeDocEnum; label: string }[] = [
    { value: 'NOTE_SERVICE_INTERNE',  label: 'Note de service interne' },
    { value: 'NOTE_SERVICE_EXTERNE',  label: 'Note de service externe' },
    { value: 'NOTE_ADMINISTRATIVE',   label: 'Note administrative' },
    { value: 'CIRCULAIRE',            label: 'Circulaire' },
    { value: 'RAPPORT',               label: 'Rapport' },
    { value: 'COMPTE_RENDU',          label: 'Compte rendu' },
  ];

  displayedCols = ['reference', 'type', 'dateCreation', 'niveauAcces', 'statut', 'actions'];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    const type = this.filtre() as TypeDocEnum | undefined;
    this.adminService.getDocuments(type || undefined).subscribe({
      next: docs => { this.documents.set(docs); this.loading.set(false); },
      error: () => {
        this.snackBar.open('Erreur chargement documents', 'Fermer', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  onFiltreChange(value: TypeDocEnum | ''): void {
    this.filtre.set(value);
    this.load();
  }

  openCreateDialog(): void {
    const ref = this.dialog.open(AdminDocumentDialogComponent, {
      width: '520px',
      data: { types: this.types }
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.adminService.createDocument(result).subscribe({
          next: () => {
            this.snackBar.open('Document créé', 'Fermer', { duration: 2000 });
            this.load();
          },
          error: () => this.snackBar.open('Erreur création document', 'Fermer', { duration: 3000 })
        });
      }
    });
  }

  delete(id: number): void {
    if (!confirm('Supprimer ce document ?')) return;
    this.adminService.deleteDocument(id).subscribe({
      next: () => {
        this.snackBar.open('Document supprimé', 'Fermer', { duration: 2000 });
        this.load();
      },
      error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
    });
  }

  labelType(type?: TypeDocEnum): string {
    return this.types.find(t => t.value === type)?.label ?? (type ?? '—');
  }
}
