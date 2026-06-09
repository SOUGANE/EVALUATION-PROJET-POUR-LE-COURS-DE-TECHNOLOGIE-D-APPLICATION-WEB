import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { InsertionService } from '../../../core/services/insertion.service';
import { Stage, StatutStageEnum } from '../../../core/models/stage.model';

@Component({
  selector: 'app-insertion-stages',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatSelectModule, MatFormFieldModule,
    HeaderComponent, SidebarComponent, DataTableComponent
  ],
  templateUrl: './insertion-stages.component.html'
})
export class InsertionStagesComponent implements OnInit {
  private insertionService = inject(InsertionService);

  stages = signal<Stage[]>([]);
  loading = signal(true);
  filtreStatut: StatutStageEnum | undefined = undefined;

  statuts: StatutStageEnum[] = ['EN_ATTENTE', 'EN_COURS', 'TERMINE', 'VALIDE'];

  columns = [
    { key: 'entreprise', label: 'Entreprise' },
    { key: 'sujet',      label: 'Sujet' },
    { key: 'dateDebut',  label: 'Début' },
    { key: 'dateFin',    label: 'Fin' },
    { key: 'statut',     label: 'Statut' }
  ];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.insertionService.findAllStages(this.filtreStatut).subscribe({
      next: data => { this.stages.set(data); this.loading.set(false); },
      error: ()  => this.loading.set(false)
    });
  }
}
