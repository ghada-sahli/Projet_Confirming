import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { ToastModule } from 'primeng/toast';
import { CardModule } from 'primeng/card';
import { MessageService } from 'primeng/api';

import { FactureService } from '@/core/services/facture.service';

@Component({
    selector: 'app-lot-create',
    standalone: true,
    imports: [
        CommonModule,
        ButtonModule,
        FileUploadModule,
        ToastModule,
        CardModule
    ],
    templateUrl: './lot-create.html',
    styleUrls: ['./lot-create.scss'],
    providers: [MessageService]
})
export class LotCreateComponent {
    uploading: boolean = false;
    fichierSelectionne: File | null = null;
    resultat: any = null;

    constructor(
        private factureService: FactureService,
        private router: Router,
        private messageService: MessageService
    ) {}

    onFileSelect(event: any) {
        const file = event.files[0];
        if (this.isExcelFile(file)) {
            this.fichierSelectionne = file;
        } else {
            this.messageService.add({
                severity: 'warn',
                summary: 'Fichier invalide',
                detail: 'Veuillez sélectionner un fichier Excel (.xlsx ou .xls)'
            });
        }
    }

    isExcelFile(file: File): boolean {
        return [
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.ms-excel'
        ].includes(file.type);
    }

    peutUploader(): boolean {
        return this.fichierSelectionne !== null && !this.uploading;
    }

    uploadFichier() {
        if (!this.fichierSelectionne) return;

        this.uploading = true;
        this.resultat = null;

        this.factureService.uploadFichierExcel(this.fichierSelectionne).subscribe({
            next: (response) => {
                this.uploading = false;
                this.resultat = response;

                const nbValides = response.nombreFacturesValides;
                const nbRejetees = response.nombreFacturesRejetees;

                if (nbRejetees > 0 && nbValides > 0) {
                    // Upload partiel
                    this.messageService.add({
                        severity: 'warn',
                        summary: 'Traitement partiel',
                        detail: `${nbValides} facture(s) valides, ${nbRejetees} rejetée(s)`
                    });
                } else if (nbRejetees > 0 && nbValides === 0) {
                    // Tout rejeté
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Lot rejeté',
                        detail: 'Toutes les factures ont été rejetées'
                    });
                } else {
                    // Tout OK
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: `${nbValides} facture(s) injectée(s) avec succès`
                    });
                }

                // Rediriger vers le détail du lot après 2 secondes
                setTimeout(() => {
                    this.router.navigate(['/lots', response.numeroLot]);
                }, 2000);
            },
            error: (err) => {
                this.uploading = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: err.error?.message || 'Erreur lors du traitement du fichier'
                });
            }
        });
    }

    annuler() {
        this.router.navigate(['/lots']);
    }
}