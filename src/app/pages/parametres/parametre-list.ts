import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { MenuModule } from 'primeng/menu';
import { MessageService, MenuItem } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { ParametreService } from '../../core/services/parametre.service';
import { Parametre } from '../../core/models/parametre.model';

@Component({
    selector: 'app-parametre-list',
    standalone: true,
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        DialogModule,
        ToastModule,
        MenuModule,
        FormsModule
    ],
    templateUrl: './parametre-list.html',
    providers: [MessageService]
})
export class ParametreList implements OnInit {
    parametres: Parametre[] = [];
    loading: boolean = false;
    
    showEditDialog: boolean = false;
    selectedParametre: Parametre | null = null;
    newValue: string = '';

    constructor(
        private parametreService: ParametreService,
        private messageService: MessageService
    ) {}

    ngOnInit() {
        this.loadParametres();
    }

    loadParametres() {
        this.loading = true;
        this.parametreService.getAllParametres().subscribe({
            next: (parametres) => {
                this.parametres = parametres;
                this.loading = false;
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger les paramètres'
                });
                this.loading = false;
            }
        });
    }

    openEditDialog(parametre: Parametre) {
        this.selectedParametre = parametre;
        this.newValue = parametre.valeurParametre;
        this.showEditDialog = true;
    }

    saveParametre() {
        if (!this.selectedParametre) return;

        this.parametreService.updateParametre(
            this.selectedParametre.codeParametre, 
            this.newValue
        ).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Succès',
                    detail: 'Paramètre mis à jour avec succès'
                });
                this.showEditDialog = false;
                this.loadParametres();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: err.error?.message || 'Erreur lors de la mise à jour'
                });
            }
        });
    }

    cancelEdit() {
        this.showEditDialog = false;
        this.selectedParametre = null;
        this.newValue = '';
    }
}