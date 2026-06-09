import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/utilisateur.model';
import { CompteRendu, TypeReunionEnum } from '../models/compte-rendu.model';

@Injectable({ providedIn: 'root' })
export class CommunicationService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/communication`;

  findAll(type?: TypeReunionEnum): Observable<CompteRendu[]> {
    const params = type ? `?type=${type}` : '';
    return this.http
      .get<ApiResponse<CompteRendu[]>>(`${this.API}/comptes-rendus${params}`)
      .pipe(map(r => r.data));
  }

  findById(id: number): Observable<CompteRendu> {
    return this.http
      .get<ApiResponse<CompteRendu>>(`${this.API}/comptes-rendus/${id}`)
      .pipe(map(r => r.data));
  }

  create(cr: Partial<CompteRendu>): Observable<CompteRendu> {
    return this.http
      .post<ApiResponse<CompteRendu>>(`${this.API}/comptes-rendus`, cr)
      .pipe(map(r => r.data));
  }

  update(id: number, cr: Partial<CompteRendu>): Observable<CompteRendu> {
    return this.http
      .put<ApiResponse<CompteRendu>>(`${this.API}/comptes-rendus/${id}`, cr)
      .pipe(map(r => r.data));
  }

  delete(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/comptes-rendus/${id}`);
  }

  notifier(id: number): Observable<ApiResponse<null>> {
    return this.http.post<ApiResponse<null>>(
      `${this.API}/comptes-rendus/${id}/notifier`,
      {}
    );
  }
}
