export interface Note {
  id: number;
  valeur?: number;
  mention?: string;
  dateSaisie?: string;
  evaluationId?: number;
  etudiantId?: number;
  evaluation?: {
    id: number;
    type?: string;
    date?: string;
    coefficient?: number;
    statut?: string;
    salle?: string;
    formation?: { id: number; intitule?: string; niveau?: string; };
  };
}
