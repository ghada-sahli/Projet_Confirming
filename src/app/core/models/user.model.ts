export interface User {
  id: number;
  login: string;
  email: string;
  nom?: string;
  prenom?: string;
  telephone?: string;
  statut: string;
  premiereConnexion: boolean;
  bloque: boolean;
  nombreTentativesEchouees: number;
  dateCreation: string;
  dateModification?: string;
  dateDerniereConnexion?: string;
  dateModificationPassword?: string;
  typeUtilisateur: string;
  raisonSociale?: string;
  nif?: string;
  adresse?: string;
  fax?: string;
  secteurActivite?: string;
  registreCommerce?: string;
  matricule?: string;
  role?: string;
  agence?: string;
  groupe?: {
    id: number;
    nomGroupe: string;
    description?: string;
  };
  banque?: {
    id: number;
    nom: string;
    code: string;
    adresse?: string;
  };
}

