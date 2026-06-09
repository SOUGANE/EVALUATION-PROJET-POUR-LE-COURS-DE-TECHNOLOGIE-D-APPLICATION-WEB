import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { EtudiantService } from '../../../core/services/etudiant.service';
import { Cours } from '../../../core/models/cours.model';

export const TYPE_META: Record<string, { label: string; color: string; bg: string }> = {
  COURS_MAGISTRAL: { label: 'CM',          color: '#1565c0', bg: '#e3f2fd' },
  TD:              { label: 'TD',          color: '#2e7d32', bg: '#e8f5e9' },
  TP:              { label: 'TP',          color: '#e65100', bg: '#fff3e0' },
  PRESENTIEL:      { label: 'Présentiel',  color: '#6a1b9a', bg: '#f3e5f5' },
  DISTANCIEL:      { label: 'Distanciel',  color: '#00838f', bg: '#e0f7fa' },
};

const DAYS_FR = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];

@Component({
  selector: 'app-etudiant-cours',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatIconModule, MatButtonToggleModule,
    MatProgressSpinnerModule, MatSnackBarModule,
    HeaderComponent, SidebarComponent
  ],
  templateUrl: './etudiant-cours.component.html'
})
export class EtudiantCoursComponent implements OnInit {
  private etudiantService = inject(EtudiantService);
  private snackBar        = inject(MatSnackBar);

  allCours = signal<Cours[]>([]);
  loading  = signal(true);
  erreur   = signal<string | null>(null);
  filtre   = signal<string>('TOUS');

  coursFiltres = computed(() => {
    const f = this.filtre();
    return f === 'TOUS'
      ? this.allCours()
      : this.allCours().filter(c => c.type === f);
  });

  groupesParJour = computed(() => {
    const groupes: { jour: string; cours: Cours[] }[] = [];
    const avecDate  = this.coursFiltres().filter(c => c.dateHeure);
    const sansDate  = this.coursFiltres().filter(c => !c.dateHeure);

    const map = new Map<string, Cours[]>();
    for (const c of avecDate) {
      const d   = new Date(c.dateHeure!);
      const key = d.toISOString().slice(0, 10);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(c);
    }

    const sortedKeys = [...map.keys()].sort();
    for (const key of sortedKeys) {
      const d    = new Date(key);
      const jour = `${DAYS_FR[d.getDay()]} ${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()}`;
      groupes.push({ jour, cours: map.get(key)! });
    }

    if (sansDate.length) {
      groupes.push({ jour: 'Sans date planifiée', cours: sansDate });
    }

    return groupes;
  });

  typesDisponibles = computed(() => {
    const types = [...new Set(this.allCours().map(c => c.type).filter(Boolean))] as string[];
    return types;
  });

  ngOnInit(): void {
    const raw = localStorage.getItem('uchk_user');
    if (!raw) { this.erreur.set('Session introuvable.'); this.loading.set(false); return; }
    const user = JSON.parse(raw) as { id?: number };
    if (!user.id) { this.erreur.set('Identifiant manquant.'); this.loading.set(false); return; }

    this.etudiantService.getCours(user.id).subscribe({
      next: data => {
        const sorted = (Array.isArray(data) ? data : [])
          .sort((a, b) => (a.dateHeure ?? '').localeCompare(b.dateHeure ?? ''));
        this.allCours.set(sorted);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const msg = err.status === 0
          ? 'Impossible de joindre le serveur'
          : `Erreur ${err.status} lors du chargement`;
        this.erreur.set(msg);
        this.snackBar.open(msg, 'Fermer', { duration: 6000 });
        this.loading.set(false);
      }
    });
  }

  meta(type?: string) {
    return TYPE_META[type ?? ''] ?? { label: type ?? '—', color: '#555', bg: '#f5f5f5' };
  }

  formatHeure(dateHeure?: string): string {
    if (!dateHeure) return '';
    const d = new Date(dateHeure);
    return `${d.getHours().toString().padStart(2,'0')}h${d.getMinutes().toString().padStart(2,'0')}`;
  }
}
