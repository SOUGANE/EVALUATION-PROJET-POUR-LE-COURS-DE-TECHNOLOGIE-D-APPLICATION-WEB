export type TypeEvalEnum =
  | 'DEVOIR'
  | 'EXAMEN_PARTIEL'
  | 'EXAMEN_FINAL'
  | 'PROJET'
  | 'SOUTENANCE';

export interface Evaluation {
  id: number;
  type?: TypeEvalEnum;
  date?: string;
  salle?: string;
  coefficient?: number;
  statut?: string;
  formationId?: number;
}
