// src/app/pages/fournisseurs/fournisseur-list.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { FournisseurService } from '../../core/services/fournisseur.service';
import { AuthService } from '../../core/services/auth.service';
import { Fournisseur } from '../../core/models/fournisseur.model';
import { FournisseurFormDialogComponent } from './fournisseur-form-dialog.component';

@Component({
    selector: 'app-fournisseur-list',
    standalone: true,
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        CardModule,
        TagModule,
        ConfirmDialogModule,
        ToastModule,
        TooltipModule,
        FournisseurFormDialogComponent
    ],
    providers: [ConfirmationService, MessageService],
    templateUrl: './fournisseur-list.component.html',
    styleUrls: ['./fournisseur-list.component.scss']
})
export class FournisseurListComponent implements OnInit {
    fournisseurs: Fournisseur[] = [];
    loading = false;
    displayDialog = false;
    dialogMode: 'create' | 'edit' = 'create';
    selectedFournisseur: Fournisseur | null = null;
    isClient = false;

    constructor(
        private fournisseurService: FournisseurService,
        private authService: AuthService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService
    ) {}

    ngOnInit() {
        const user = this.authService.getCurrentUser();
        this.isClient = user?.typeUtilisateur === 'DONNEUR_ORDRE';
        this.loadFournisseurs();
    }

    loadFournisseurs() {
        this.loading = true;
        
        const request = this.isClient 
            ? this.fournisseurService.getMesFournisseurs()
            : this.fournisseurService.getAllFournisseurs();

        request.subscribe({
            next: (data) => {
                this.fournisseurs = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Erreur chargement fournisseurs', err);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger les fournisseurs'
                });
                this.loading = false;
            }
        });
    }

    openCreateDialog() {
        this.dialogMode = 'create';
        this.selectedFournisseur = null;
        this.displayDialog = true;
    }

    openEditDialog(fournisseur: Fournisseur) {
        this.dialogMode = 'edit';
        this.selectedFournisseur = fournisseur;
        this.displayDialog = true;
    }

    handleSave() {
        this.displayDialog = false;
        this.loadFournisseurs();
    }

    confirmDelete(fournisseur: Fournisseur) {
        this.confirmationService.confirm({
            message: `Voulez-vous vraiment retirer ${fournisseur.raisonSociale} de votre liste ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Oui',
            rejectLabel: 'Non',
            accept: () => {
                this.deleteFournisseur(fournisseur.id);
            }
        });
    }

    deleteFournisseur(id: number) {
        this.fournisseurService.dissocierFournisseur(id).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Succès',
                    detail: 'Fournisseur retiré avec succès'
                });
                this.loadFournisseurs();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: err?.error?.message || 'Erreur lors de la suppression'
                });
            }
        });
    }

   getStatutSeverity(statut: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (statut) {
        case 'ACTIF': return 'success';
        case 'INACTIF': return 'warn';
        case 'SUSPENDU': return 'danger';
        default: return 'info';
    }
}
}