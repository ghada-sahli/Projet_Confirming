export interface LoginRequest {
  login: string;
  motDePasse: string;
}

export interface LoginResponse {
  token: string;
  type: string;
  id: number;
  login: string;
  email: string;
  typeUtilisateur: string;
  groupeId?: number;
  groupeNom?: string;
  banqueId?: number;
  banqueNom?: string;
  banqueCode?: string;
  message: string;
   doitChangerPassword?: boolean;      
  premiereConnexion?: boolean;
}