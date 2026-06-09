export type RoleEnum =
  | 'ADMIN'
  | 'ENSEIGNANT'
  | 'ENSEIGNANT_ASSOCIE'
  | 'TUTEUR'
  | 'ETUDIANT'
  | 'APPUI_INSERTION';

export interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: RoleEnum;
  actif: boolean;
  dateCreation?: string;
}

export interface AuthUser {
  id?: number;
  token: string;
  role: RoleEnum;
  nom: string;
  prenom: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
