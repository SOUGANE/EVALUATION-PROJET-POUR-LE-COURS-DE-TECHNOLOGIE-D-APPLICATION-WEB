export interface Formation {
  id: number;
  intitule: string;
  type?: string;
  niveau?: string;
  dateDebut?: string;
  dateFin?: string;
  montantFinancement?: number;
  typeFinancement?: string;
  nbFormesH?: number;
  nbFormesF?: number;
}
