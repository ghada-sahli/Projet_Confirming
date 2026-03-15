export interface LotFactures {
  id: number;
  numeroLot: string;
  dateInjection: string;
  montantTotal: number;
  nombreFactures: number;
  statut: StatutLot;
  fichierSource?: string;
  donneurOrdre: {
    id: number;
    raisonSociale: string;
  };
  factures?: any[]; // Détails factures si chargées
}

export enum StatutLot {
  EN_TRAITEMENT = 'EN_TRAITEMENT',
  A_VALIDER = 'A_VALIDER',
  TRAITE = 'TRAITE',
  PARTIEL = 'PARTIEL',
  REJETE = 'REJETE'
}