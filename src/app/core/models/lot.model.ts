// src/app/core/models/lot.model.ts

import { Facture } from './facture.model';

export interface Lot {
    id: number;
    numeroLot: string;
    dateIntegration: string;  // Format ISO : "2026-02-27"
    heureIntegration: string; // Format : "14:30:45"
    nombreFactures: number;
    montantTotal: number;
    statut: StatutLot;
    fichierSource?: string;
    dateCreation: string;
    dateModification?: string;
    
    // Relations
    factures?: Facture[];  // Liste des factures (optionnel, chargé si nécessaire)
    donneurOrdre: DonneurOrdreSummary;  // Info résumée du client
}

// Résumé du donneur d'ordre
export interface DonneurOrdreSummary {
    id: number;
    login: string;
    raisonSociale: string;
    email: string;
}

// Enum des statuts de lot
export enum StatutLot {
    EN_ATTENTE_VALIDATION = 'EN_ATTENTE_VALIDATION',
    VALIDE = 'VALIDE',
    EN_COURS_FINANCEMENT = 'EN_COURS_FINANCEMENT',
    FINANCE = 'FINANCE',
    REJETE = 'REJETE',
    PARTIELLEMENT_FINANCE = 'PARTIELLEMENT_FINANCE'
}

// Labels pour l'affichage
export const StatutLotLabels: Record<StatutLot, string> = {
    [StatutLot.EN_ATTENTE_VALIDATION]: 'En attente de validation',
    [StatutLot.VALIDE]: 'Validé',
    [StatutLot.EN_COURS_FINANCEMENT]: 'En cours de financement',
    [StatutLot.FINANCE]: 'Financé',
    [StatutLot.REJETE]: 'Rejeté',
    [StatutLot.PARTIELLEMENT_FINANCE]: 'Partiellement financé'
};

// Couleurs pour les badges
export const StatutLotSeverity: Record<StatutLot, 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast'> = {
    [StatutLot.EN_ATTENTE_VALIDATION]: 'warn',
    [StatutLot.VALIDE]: 'info',
    [StatutLot.EN_COURS_FINANCEMENT]: 'secondary',
    [StatutLot.FINANCE]: 'success',
    [StatutLot.REJETE]: 'danger',
    [StatutLot.PARTIELLEMENT_FINANCE]: 'contrast'
};

// DTO pour créer un lot
export interface CreateLotRequest {
    // Un lot vide est créé, puis on y ajoute les factures
}

// DTO pour upload de factures
export interface UploadFactureRequest {
    fichier: File;
    numeroLot: string;
    loginFournisseur: string;
}