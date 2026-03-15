export interface Fournisseur {
    id: number;
    login: string;
    email: string;
    telephone?: string;
    raisonSociale: string;
    nif: string;
    adresse?: string;
    secteurActivite?: string;
    registreCommerce?: string;
    statut: string;
    bloque: boolean;
    dateCreation: string;
    dateDerniereConnexion?: string;
    
    groupe?: {
        id: number;
        nomGroupe: string;
    };
    banque?: {
        id: number;
        nom: string;
        code: string;
    };
    
    // ✅ NOUVEAU
    clients?: Client[];
}

// ✅ NOUVEAU
export interface Client {
    id: number;
    login: string;
    raisonSociale: string;
    email: string;
    telephone?: string;
    statut: string;
}

export interface CreateFournisseurRequest {
    raisonSociale: string;
    nif: string;
    email: string;
    telephone?: string;
    adresse?: string;
    secteurActivite?: string;
    registreCommerce?: string;
}