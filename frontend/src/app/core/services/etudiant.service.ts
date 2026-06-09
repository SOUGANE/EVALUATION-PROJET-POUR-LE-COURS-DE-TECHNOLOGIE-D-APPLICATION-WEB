import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/utilisateur.model';
import { Etudiant } from '../models/etudiant.model';
import { Note } from '../models/note.model';
import { Stage } from '../models/stage.model';
import { Cours } from '../models/cours.model';

interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class EtudiantService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/etudiants`;

  findAll(page = 0, size = 20): Observable<PagedResponse<Etudiant>> {
    return this.http
      .get<ApiResponse<PagedResponse<Etudiant>>>(`${this.API}?page=${page}&size=${size}`)
      .pipe(map(r => r.data));
  }

  findById(id: number): Observable<Etudiant> {
    return this.http
      .get<ApiResponse<Etudiant>>(`${this.API}/${id}`)
      .pipe(map(r => r.data));
  }

  create(etudiant: Partial<Etudiant>): Observable<Etudiant> {
    return this.http
      .post<ApiResponse<Etudiant>>(this.API, etudiant)
      .pipe(map(r => r.data));
  }

  update(id: number, etudiant: Partial<Etudiant>): Observable<Etudiant> {
    return this.http
      .put<ApiResponse<Etudiant>>(`${this.API}/${id}`, etudiant)
      .pipe(map(r => r.data));
  }

  delete(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/${id}`);
  }

  getNotes(id: number): Observable<Note[]> {
    return this.http
      .get<ApiResponse<Note[]>>(`${this.API}/${id}/notes`)
      .pipe(map(r => r.data));
  }

  getMoyenne(id: number): Observable<number> {
    return this.http
      .get<ApiResponse<number>>(`${this.API}/${id}/moyenne`)
      .pipe(map(r => r.data));
  }

  getStages(id: number): Observable<Stage[]> {
    return this.http
      .get<ApiResponse<Stage[]>>(`${this.API}/${id}/stages`)
      .pipe(map(r => r.data));
  }

  getCours(id: number): Observable<Cours[]> {
    return this.http
      .get<ApiResponse<Cours[]>>(`${this.API}/${id}/cours`)
      .pipe(map(r => r.data));
  }
}
