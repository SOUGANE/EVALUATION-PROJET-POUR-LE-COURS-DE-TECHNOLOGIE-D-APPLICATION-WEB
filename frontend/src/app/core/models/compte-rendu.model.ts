export type TypeReunionEnum =
  | 'REUNION'
  | 'RENCONTRE'
  | 'SEMINAIRE'
  | 'WEBINAIRE'
  | 'CONSEIL_UNIVERSITE';

export interface CompteRendu {
  id: number;
  type?: TypeReunionEnum;
  titre?: string;
  dateReunion?: string;
  lieu?: string;
  contenu?: string;
  statut?: string;
}
