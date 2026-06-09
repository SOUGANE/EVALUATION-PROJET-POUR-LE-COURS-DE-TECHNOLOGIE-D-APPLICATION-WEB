import { Utilisateur } from './utilisateur.model';

export interface Etudiant extends Utilisateur {
  ine?: string;
  dateNaissance?: string;
  anneeDebut?: string;
  anneeSortie?: string;
  promo?: string;
  autresFormations?: string;
  formationId?: number;
  formation?: { id: number; intitule?: string; niveau?: string; dateDebut?: string; dateFin?: string; };
}
