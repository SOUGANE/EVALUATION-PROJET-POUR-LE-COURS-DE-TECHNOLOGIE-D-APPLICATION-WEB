export type StatutStageEnum = 'EN_ATTENTE' | 'EN_COURS' | 'TERMINE' | 'VALIDE';
export type TypeInsertionEnum = 'AUTO_EMPLOI' | 'EMPLOI_SALARIE' | 'POURSUITE_ETUDES' | 'NON_RENSEIGNE';

export interface Stage {
  id: number;
  dateDebut?: string;
  dateFin?: string;
  entreprise?: string;
  sujet?: string;
  bilan?: string;
  statut?: StatutStageEnum;
  typeInsertion?: TypeInsertionEnum;
  registreContact?: string;
  etudiantId?: number;
  partenaireId?: number;
  etudiant?: { id: number; nom?: string; prenom?: string; ine?: string; };
  partenaire?: { id: number; raisonSociale?: string; };
}
