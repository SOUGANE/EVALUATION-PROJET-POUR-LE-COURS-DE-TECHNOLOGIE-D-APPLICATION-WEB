import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Utilisateur } from '../models/utilisateur.model';
import { Courrier, SensCourrierEnum } from '../models/courrier.model';

export type TypeDocEnum =
  | 'NOTE_SERVICE_INTERNE'
  | 'NOTE_SERVICE_EXTERNE'
  | 'NOTE_ADMINISTRATIVE'
  | 'CIRCULAIRE'
  | 'RAPPORT'
  | 'COMPTE_RENDU';

export type NiveauAccesEnum = 'PUBLIC' | 'INTERNE' | 'CONFIDENTIEL' | 'SECRET';

export interface Document {
  id: number;
  type?: TypeDocEnum;
  reference?: string;
  dateCreation?: string;
  cheminFichier?: string;
  niveauAcces?: NiveauAccesEnum;
  statut?: string;
  createurId?: number;
}

export interface BudgetLigne {
  id: number;
  annee?: number;
  categorie?: string;
  montantPrevisionnel?: number;
  montantRealise?: number;
  statut?: string;
  noteOrientation?: string;
  administrateurId?: number;
}

export interface Formateur extends Utilisateur {
  matricule?: string;
  specialite?: string;
  typeFormateur?: 'ENSEIGNANT' | 'ENSEIGNANT_ASSOCIE' | 'TUTEUR';
  grade?: string;
}

export interface StatsGlobales {
  nbEtudiants: number;
  nbFormateurs: number;
  nbFormations: number;
  nbCourriers: number;
  nbStages: number;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/admin`;

  // Courrier
  getCourriers(sens?: SensCourrierEnum): Observable<Courrier[]> {
    const params = sens ? `?sens=${sens}` : '';
    return this.http
      .get<ApiResponse<Courrier[]>>(`${this.API}/courrier${params}`)
      .pipe(map(r => r.data));
  }

  getCourrierById(id: number): Observable<Courrier> {
    return this.http
      .get<ApiResponse<Courrier>>(`${this.API}/courrier/${id}`)
      .pipe(map(r => r.data));
  }

  createCourrier(courrier: Partial<Courrier>): Observable<Courrier> {
    return this.http
      .post<ApiResponse<Courrier>>(`${this.API}/courrier`, courrier)
      .pipe(map(r => r.data));
  }

  updateCourrier(id: number, courrier: Partial<Courrier>): Observable<Courrier> {
    return this.http
      .put<ApiResponse<Courrier>>(`${this.API}/courrier/${id}`, courrier)
      .pipe(map(r => r.data));
  }

  deleteCourrier(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/courrier/${id}`);
  }

  // Budget
  getBudgetByAnnee(annee: number): Observable<BudgetLigne[]> {
    return this.http
      .get<ApiResponse<BudgetLigne[]>>(`${this.API}/budget/${annee}`)
      .pipe(map(r => r.data));
  }

  createBudgetLigne(ligne: Partial<BudgetLigne>): Observable<BudgetLigne> {
    return this.http
      .post<ApiResponse<BudgetLigne>>(`${this.API}/budget`, ligne)
      .pipe(map(r => r.data));
  }

  updateBudgetLigne(id: number, ligne: Partial<BudgetLigne>): Observable<BudgetLigne> {
    return this.http
      .put<ApiResponse<BudgetLigne>>(`${this.API}/budget/${id}`, ligne)
      .pipe(map(r => r.data));
  }

  deleteBudgetLigne(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/budget/${id}`);
  }

  // Documents
  getDocuments(type?: TypeDocEnum): Observable<Document[]> {
    const params = type ? `?type=${type}` : '';
    return this.http
      .get<ApiResponse<Document[]>>(`${this.API}/documents${params}`)
      .pipe(map(r => r.data));
  }

  createDocument(doc: Partial<Document>): Observable<Document> {
    return this.http
      .post<ApiResponse<Document>>(`${this.API}/documents`, doc)
      .pipe(map(r => r.data));
  }

  deleteDocument(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/documents/${id}`);
  }

  // RH
  getFormateurs(): Observable<Formateur[]> {
    return this.http
      .get<ApiResponse<Formateur[]>>(`${this.API}/personnel/formateurs`)
      .pipe(map(r => r.data));
  }

  // Utilisateurs
  getUtilisateurs(): Observable<Utilisateur[]> {
    return this.http
      .get<ApiResponse<Utilisateur[]>>(`${this.API}/utilisateurs`)
      .pipe(map(r => r.data));
  }

  createUtilisateur(req: Partial<Utilisateur> & { motDePasse?: string }): Observable<Utilisateur> {
    return this.http
      .post<ApiResponse<Utilisateur>>(`${this.API}/utilisateurs`, req)
      .pipe(map(r => r.data));
  }

  updateUtilisateur(id: number, req: Partial<Utilisateur> & { motDePasse?: string }): Observable<Utilisateur> {
    return this.http
      .put<ApiResponse<Utilisateur>>(`${this.API}/utilisateurs/${id}`, req)
      .pipe(map(r => r.data));
  }

  deleteUtilisateur(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.API}/utilisateurs/${id}`);
  }

  // Stats
  getStats(): Observable<StatsGlobales> {
    return this.http
      .get<ApiResponse<StatsGlobales>>(`${this.API}/stats`)
      .pipe(map(r => r.data));
  }
}
