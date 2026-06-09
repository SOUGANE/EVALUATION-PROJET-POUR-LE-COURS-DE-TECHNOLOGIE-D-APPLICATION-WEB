export type SensCourrierEnum = 'ARRIVE' | 'DEPART';

export interface Courrier {
  id: number;
  sens: SensCourrierEnum;
  objet: string;
  dateCourrier?: string;
  expediteur?: string;
  destinataire?: string;
  statut?: string;
  numeroEnregistrement?: string;
  administrateurId?: number;
}
