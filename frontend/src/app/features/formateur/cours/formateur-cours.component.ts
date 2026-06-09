import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { FormationService } from '../../../core/services/formation.service';
import { Cours } from '../../../core/models/cours.model';

@Component({
  selector: 'app-formateur-cours',
  standalone: true,
  imports: [CommonModule, MatCardModule, HeaderComponent, SidebarComponent, DataTableComponent],
  templateUrl: './formateur-cours.component.html'
})
export class FormateurCoursComponent implements OnInit {
  private formationService = inject(FormationService);

  cours = signal<Cours[]>([]);
  loading = signal(true);

  columns = [
    { key: 'intitule',      label: 'Cours' },
    { key: 'matiere',       label: 'Matière' },
    { key: 'volumeHoraire', label: 'Volume (h)' },
    { key: 'salle',         label: 'Salle' },
    { key: 'type',          label: 'Type' }
  ];

  ngOnInit(): void {
    this.formationService.getCours(1).subscribe({
      next: data => { this.cours.set(data); this.loading.set(false); },
      error: ()  => this.loading.set(false)
    });
  }
}
