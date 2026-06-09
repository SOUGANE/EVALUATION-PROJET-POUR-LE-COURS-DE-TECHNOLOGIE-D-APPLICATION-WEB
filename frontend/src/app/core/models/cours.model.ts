export type TypeCoursEnum =
  | 'COURS_MAGISTRAL'
  | 'TD'
  | 'TP'
  | 'PRESENTIEL'
  | 'DISTANCIEL';

export interface Cours {
  id: number;
  intitule: string;
  matiere?: string;
  volumeHoraire?: number;
  salle?: string;
  dateHeure?: string;
  type?: TypeCoursEnum;
  formationId?: number;
}
