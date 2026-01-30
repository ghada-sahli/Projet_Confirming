export interface User {
  id: number;
  login: string;
  email: string;
  telephone?: string;
  statut: string;
  premiereConnexion: boolean;
  bloque: boolean;
  nombreTentativesEchouees: number;
  dateCreation: string;
  dateDerniereConnexion?: string;
  typeUtilisateur: string;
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

export interface ChangePasswordRequest {
  ancienMotDePasse: string;
  nouveauMotDePasse: string;
  confirmationMotDePasse: string;
}