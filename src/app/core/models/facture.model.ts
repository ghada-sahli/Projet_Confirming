export interface Facture {
    id: number;
    numeroFacture: string;

    // ✅ CORRIGÉ
    montantFacture: number;
    dateFacture: string;

    devise?: string;
    dateCreation: string;
    dateModification?: string;
    statut: StatutFacture;
    statutValidation?: string;

    // Anomalie
    enAnomalie: boolean;
    typeErreur?: string;
    anomalie?: string;
    motifRejet?: string;
    dateRefus?: string;

    // Bénéficiaire
    nifFournisseur?: string;
    libelleBeneficiaire?: string;
    adresseBeneficiaire?: string;
    faxBeneficiaire?: string;
    contactBeneficiaire?: string;
    telephoneContact?: string;
    emailContact?: string;
    secteurActivite?: string;
    compteContribuable?: string;
    motifVirement?: string;

    // RIB
    codeBanque?: string;
    codeGuichet?: string;
    numeroCompte?: string;
    cleRib?: string;

    // Données financières
    taux?: number;
    commissionHT?: number;
    interetCalculeHT?: number;
    tob?: number;
    commissionTTC?: number;
    interetCalculeTTC?: number;
    totalFraisPreleve?: number;
    netPaye?: number;
    nbreJourFinan?: number;
    montantVirementBeneficiaire?: number;

    // Dates financement
    dateFinancement?: string;
    dateVirement?: string;
    dateEnvoiProp?: string;

    // Correction
    idFactureErronnee?: number;

    // Relations
    lot: LotSummary;
    fournisseur?: FournisseurSummary;
    donneurOrdre: ClientSummary;
}

export interface LotSummary {
    id: number;
    numeroLot: string;
    dateIntegration: string;
    statut: string;
}

export interface FournisseurSummary {
    id: number;
    login: string;
    raisonSociale: string;
    nif: string;
    email: string;
}

export interface ClientSummary {
    id: number;
    login: string;
    raisonSociale: string;
    email: string;
}

export enum StatutFacture {
    EN_ATTENTE_VALIDATION = 'EN_ATTENTE_VALIDATION',
    VALIDEE = 'VALIDEE',
    EN_COURS_FINANCEMENT = 'EN_COURS_FINANCEMENT',
    FINANCEE = 'FINANCEE',
    REJETEE = 'REJETEE'
}

export const StatutFactureLabels: Record<StatutFacture, string> = {
    [StatutFacture.EN_ATTENTE_VALIDATION]: 'En attente de validation',
    [StatutFacture.VALIDEE]: 'Validée',
    [StatutFacture.EN_COURS_FINANCEMENT]: 'En cours de financement',
    [StatutFacture.FINANCEE]: 'Financée',
    [StatutFacture.REJETEE]: 'Rejetée'
};

export const StatutFactureSeverity: Record<StatutFacture, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
    [StatutFacture.EN_ATTENTE_VALIDATION]: 'warn',
    [StatutFacture.VALIDEE]: 'info',
    [StatutFacture.EN_COURS_FINANCEMENT]: 'secondary',
    [StatutFacture.FINANCEE]: 'success',
    [StatutFacture.REJETEE]: 'danger'
};