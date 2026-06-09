import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { FormationService } from '../../../core/services/formation.service';
import { Formation } from '../../../core/models/formation.model';
import { Cours } from '../../../core/models/cours.model';
import { Evaluation } from '../../../core/models/evaluation.model';

@Component({
  selector: 'app-formation-detail',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatTabsModule,
    HeaderComponent, SidebarComponent, DataTableComponent
  ],
  templateUrl: './formation-detail.component.html'
})
export class FormationDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private formationService = inject(FormationService);

  formation = signal<Formation | null>(null);
  cours = signal<Cours[]>([]);
  evaluations = signal<Evaluation[]>([]);

  coursCols = [
    { key: 'intitule',      label: 'Cours' },
    { key: 'matiere',       label: 'Matière' },
    { key: 'volumeHoraire', label: 'Volume (h)' },
    { key: 'type',          label: 'Type' }
  ];

  evalCols = [
    { key: 'type',        label: 'Type' },
    { key: 'date',        label: 'Date' },
    { key: 'coefficient', label: 'Coefficient' },
    { key: 'statut',      label: 'Statut' }
  ];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.formationService.findById(id).subscribe(f => this.formation.set(f));
    this.formationService.getCours(id).subscribe(c => this.cours.set(c));
    this.formationService.getEvaluations(id).subscribe(e => this.evaluations.set(e));
  }
}
