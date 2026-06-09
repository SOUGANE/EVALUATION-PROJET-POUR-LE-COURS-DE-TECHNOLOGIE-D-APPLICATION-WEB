export type TypePartenaireEnum =
  | 'ENTREPRISE'
  | 'ONG'
  | 'INSTITUTION'
  | 'ORGANISME_PUBLIC';

export interface Partenaire {
  id: number;
  raisonSociale: string;
  secteur?: string;
  contact?: string;
  email?: string;
  typePartenariat?: TypePartenaireEnum;
}
