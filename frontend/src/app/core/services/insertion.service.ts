import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/utilisateur.model';
import { Stage, StatutStageEnum } from '../models/stage.model';
import { Partenaire } from '../models/partenaire.model';

export interface StatsInsertion {
  totalSortants: number;
  enStage: number;
  termines: number;
  valides: number;
  tauxValidation: number;
  autoEmploi: number;
  emploiSalarie: number;
  poursuiteEtudes: number;
  nbStagesTotal?: number;
  nbStagesEnCours?: number;
  nbStagesTermines?: number;
  nbPartenaires?: number;
}

@Injectable({ providedIn: 'root' })
export class InsertionService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/insertion`;

  // ── Stages ────────────────────────────────────────────────
  findAllStages(statut?: StatutStageEnum): Observable<Stage[]> {
    const params = statut ? `?statut=${statut}` : '';
    return this.http
      .get<ApiResponse<Stage[]>>(`${this.API}/stages${params}`)
      .pipe(map(r => r.data));
  }

  findStageById(id: number): Observable<Stage> {
    return this.http
      .get<ApiResponse<Stage>>(`${this.API}/stages/${id}`)
      .pipe(map(r => r.data));
  }

  createStage(stage: Partial<Stage>): Observable<Stage> {
    return this.http
      .post<ApiResponse<Stage>>(`${this.API}/stages`, stage)
      .pipe(map(r => r.data));
  }

  updateStage(id: number, stage: Partial<Stage>): Observable<Stage> {
    return this.http
      .put<ApiResponse<Stage>>(`${this.API}/stages/${id}`, stage)
      .pipe(map(r => r.data));
  }

  deleteStage(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/stages/${id}`);
  }

  // ── Partenaires ───────────────────────────────────────────
  findAllPartenaires(): Observable<Partenaire[]> {
    return this.http
      .get<ApiResponse<Partenaire[]>>(`${this.API}/partenaires`)
      .pipe(map(r => r.data));
  }

  createPartenaire(partenaire: Partial<Partenaire>): Observable<Partenaire> {
    return this.http
      .post<ApiResponse<Partenaire>>(`${this.API}/partenaires`, partenaire)
      .pipe(map(r => r.data));
  }

  updatePartenaire(id: number, partenaire: Partial<Partenaire>): Observable<Partenaire> {
    return this.http
      .put<ApiResponse<Partenaire>>(`${this.API}/partenaires/${id}`, partenaire)
      .pipe(map(r => r.data));
  }

  // ── Stats ─────────────────────────────────────────────────
  getStats(): Observable<StatsInsertion> {
    return this.http
      .get<ApiResponse<StatsInsertion>>(`${this.API}/stats`)
      .pipe(map(r => r.data));
  }
}
