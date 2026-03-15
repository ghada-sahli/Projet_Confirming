import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService, ConfirmationService } from 'primeng/api';

import { LotService } from '@/core/services/lot.service';
import { FactureService } from '@/core/services/facture.service';
import { Lot, StatutLotLabels, StatutLotSeverity } from '@/core/models/lot.model';
import { Facture, StatutFactureLabels, StatutFactureSeverity } from '@/core/models/facture.model';

@Component({
    selector: 'app-lot-detail',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        TagModule,
        ToastModule,
        ConfirmDialogModule,
        TooltipModule,
        CardModule,
        ProgressSpinnerModule,
        DialogModule,      // ✅ AJOUTÉ
        InputTextModule    // ✅ AJOUTÉ
    ],
    templateUrl: './lot-detail.html',
    styleUrls: ['./lot-detail.scss'],
    providers: [MessageService, ConfirmationService]
})
export class LotDetailComponent implements OnInit {
    numeroLot: string = '';
    lot: Lot | null = null;
    factures: Facture[] = [];
    loading: boolean = false;

    // ✅ AJOUTÉ : Dialog correction RIB
    afficherDialogCorrection: boolean = false;
    factureAcorriger: Facture | null = null;
    correctionRib = {
        codeBanque: '',
        codeGuichet: '',
        numeroCompte: '',
        cleRib: ''
    };

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private lotService: LotService,
        private factureService: FactureService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.numeroLot = this.route.snapshot.params['numeroLot'];
        this.loadLot();
        this.loadFactures();
    }

    loadLot() {
        this.loading = true;
        this.lotService.getLotByNumero(this.numeroLot).subscribe({
            next: (lot) => {
                this.lot = lot;
                this.loading = false;
            },
            error: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger le lot'
                });
                this.loading = false;
                this.router.navigate(['/lots']);
            }
        });
    }

    loadFactures() {
        this.factureService.getFacturesByLot(this.numeroLot).subscribe({
            next: (factures) => {
                this.factures = factures;
            },
            error: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger les factures'
                });
            }
        });
    }

    retour() {
        this.router.navigate(['/lots']);
    }

    // ✅ AJOUTÉ : Stats factures
    getFacturesValides(): number {
        return this.factures.filter(f =>
            f.statut === 'EN_ATTENTE_VALIDATION' || f.statut === 'VALIDEE'
        ).length;
    }

    getFacturesRejetees(): number {
        return this.factures.filter(f => f.statut === 'REJETEE').length;
    }

    getFacturesEnAttente(): number {
        return this.factures.filter(f => f.statut === 'EN_ATTENTE_VALIDATION').length;
    }

    // ✅ AJOUTÉ : Ouvre le dialog de correction RIB
    corrigerFacture(facture: Facture) {
        this.factureAcorriger = facture;
        this.correctionRib = {
            codeBanque: facture.codeBanque || '',
            codeGuichet: facture.codeGuichet || '',
            numeroCompte: facture.numeroCompte || '',
            cleRib: facture.cleRib || ''
        };
        this.afficherDialogCorrection = true;
    }

    annulerCorrection() {
        this.afficherDialogCorrection = false;
        this.factureAcorriger = null;
    }

    soumettreCorrection() {
        if (!this.factureAcorriger) return;

        this.factureService.corrigerFacture(
            this.factureAcorriger.numeroFacture,
            this.correctionRib
        ).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Succès',
                    detail: 'Correction soumise, en attente de validation bancaire'
                });
                this.afficherDialogCorrection = false;
                this.loadFactures();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: err.error?.message || 'Erreur lors de la correction'
                });
            }
        });
    }

    supprimerFacture(facture: Facture) {
        if (facture.statut === 'FINANCEE') {
            this.messageService.add({
                severity: 'error',
                summary: 'Action impossible',
                detail: 'Impossible de supprimer une facture financée'
            });
            return;
        }

        this.confirmationService.confirm({
            message: `Voulez-vous vraiment supprimer la facture ${facture.numeroFacture} ?`,
            header: 'Confirmation de suppression',
            icon: 'pi pi-exclamation-triangle',
            acceptButtonStyleClass: 'p-button-danger',
            acceptLabel: 'Supprimer',
            rejectLabel: 'Annuler',
            accept: () => {
                this.factureService.supprimerFacture(facture.numeroFacture).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: 'Facture supprimée avec succès'
                        });
                        this.loadLot();
                        this.loadFactures();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: err.error?.message || 'Impossible de supprimer la facture'
                        });
                    }
                });
            }
        });
    }

    supprimerLot() {
        if (!this.lot) return;

        if (this.lot.statut === 'FINANCE' || this.lot.statut === 'EN_COURS_FINANCEMENT') {
            this.messageService.add({
                severity: 'error',
                summary: 'Action impossible',
                detail: 'Impossible de supprimer un lot financé ou en cours de financement'
            });
            return;
        }

        this.confirmationService.confirm({
            message: `Voulez-vous vraiment supprimer le lot ${this.lot.numeroLot} et toutes ses factures ?`,
            header: 'Confirmation de suppression',
            icon: 'pi pi-exclamation-triangle',
            acceptButtonStyleClass: 'p-button-danger',
            acceptLabel: 'Supprimer',
            rejectLabel: 'Annuler',
            accept: () => {
                this.lotService.supprimerLot(this.numeroLot).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: 'Lot supprimé avec succès'
                        });
                        this.router.navigate(['/lots']);
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: err.error?.message || 'Impossible de supprimer le lot'
                        });
                    }
                });
            }
        });
    }

    getStatutLotLabel(statut: string): string {
        return StatutLotLabels[statut as keyof typeof StatutLotLabels] || statut;
    }

    getStatutLotSeverity(statut: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' {
        return StatutLotSeverity[statut as keyof typeof StatutLotSeverity] || 'secondary';
    }

    getStatutFactureLabel(statut: string): string {
        return StatutFactureLabels[statut as keyof typeof StatutFactureLabels] || statut;
    }

    getStatutFactureSeverity(statut: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' {
        return StatutFactureSeverity[statut as keyof typeof StatutFactureSeverity] || 'secondary';
    }

    getStatutLotIcon(statut: string): string {
        const icons: Record<string, string> = {
            'EN_ATTENTE_VALIDATION': 'pi-clock',
            'VALIDE': 'pi-check',
            'EN_COURS_FINANCEMENT': 'pi-sync',
            'FINANCE': 'pi-check-circle',
            'REJETE': 'pi-times-circle',
            'PARTIELLEMENT_FINANCE': 'pi-info-circle'
        };
        return icons[statut] || 'pi-circle';
    }

    getStatutFactureIcon(statut: string): string {
        const icons: Record<string, string> = {
            'EN_ATTENTE_VALIDATION': 'pi-clock',
            'VALIDEE': 'pi-check',
            'EN_COURS_FINANCEMENT': 'pi-sync',
            'FINANCEE': 'pi-check-circle',
            'REJETEE': 'pi-times-circle'
        };
        return icons[statut] || 'pi-circle';
    }
}