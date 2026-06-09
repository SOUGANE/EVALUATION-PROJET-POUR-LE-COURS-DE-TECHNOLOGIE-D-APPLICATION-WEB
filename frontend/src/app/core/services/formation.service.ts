import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/utilisateur.model';
import { Formation } from '../models/formation.model';
import { Cours } from '../models/cours.model';
import { Evaluation } from '../models/evaluation.model';

@Injectable({ providedIn: 'root' })
export class FormationService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/formations`;

  findAll(): Observable<Formation[]> {
    return this.http
      .get<ApiResponse<Formation[]>>(this.API)
      .pipe(map(r => r.data));
  }

  findById(id: number): Observable<Formation> {
    return this.http
      .get<ApiResponse<Formation>>(`${this.API}/${id}`)
      .pipe(map(r => r.data));
  }

  create(formation: Partial<Formation>): Observable<Formation> {
    return this.http
      .post<ApiResponse<Formation>>(this.API, formation)
      .pipe(map(r => r.data));
  }

  update(id: number, formation: Partial<Formation>): Observable<Formation> {
    return this.http
      .put<ApiResponse<Formation>>(`${this.API}/${id}`, formation)
      .pipe(map(r => r.data));
  }

  delete(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/${id}`);
  }

  getCours(id: number): Observable<Cours[]> {
    return this.http
      .get<ApiResponse<Cours[]>>(`${this.API}/${id}/cours`)
      .pipe(map(r => r.data));
  }

  getEvaluations(id: number): Observable<Evaluation[]> {
    return this.http
      .get<ApiResponse<Evaluation[]>>(`${this.API}/${id}/evaluations`)
      .pipe(map(r => r.data));
  }

  assignerFormateur(formationId: number, formateurId: number): Observable<ApiResponse<null>> {
    return this.http.post<ApiResponse<null>>(
      `${this.API}/${formationId}/formateurs/${formateurId}`,
      {}
    );
  }
}
