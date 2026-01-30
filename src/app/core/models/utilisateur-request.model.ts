export interface CreateUtilisateurRequest {
  login: string;
  email: string;
  telephone?: string;
  typeUtilisateur: string;
  groupeId?: number | null;
  banqueId?: number | null;
  nom?: string;
  prenom?: string;
  matricule?: string;
  role?: string;
  agence?: string;
  raisonSociale?: string;
  nif?: string;
  adresse?: string;
  secteurActivite?: string;
  registreCommerce?: string;
}
