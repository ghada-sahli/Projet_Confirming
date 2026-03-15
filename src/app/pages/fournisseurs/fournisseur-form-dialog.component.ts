// src/app/pages/fournisseurs/fournisseur-form-dialog.component.ts

import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { FournisseurService } from '../../core/services/fournisseur.service';
import { Fournisseur, CreateFournisseurRequest } from '../../core/models/fournisseur.model';

@Component({
    selector: 'app-fournisseur-form-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DialogModule,
        ButtonModule,
        InputTextModule,
        MessageModule
    ],
    templateUrl: './fournisseur-form-dialog.component.html',
    styleUrls: ['./fournisseur-form-dialog.component.scss']
})
export class FournisseurFormDialogComponent implements OnChanges {
    @Input() visible = false;
    @Input() fournisseur: Fournisseur | null = null;
    @Input() mode: 'create' | 'edit' = 'create';
    @Output() visibleChange = new EventEmitter<boolean>();
    @Output() onSave = new EventEmitter<void>();

    formData: CreateFournisseurRequest = {
        raisonSociale: '',
        nif: '',
        email: '',
        telephone: '',
        adresse: '',
        secteurActivite: '',
        registreCommerce: ''
    };

    loading = false;
    errorMessage: string | null = null;

    constructor(private fournisseurService: FournisseurService) {}

    ngOnChanges() {
        if (this.fournisseur && this.mode === 'edit') {
            this.initializeForm();
        } else if (this.mode === 'create') {
            this.resetForm();
        }
    }

    initializeForm() {
        if (this.fournisseur) {
            this.formData = {
                raisonSociale: this.fournisseur.raisonSociale,
                nif: this.fournisseur.nif,
                email: this.fournisseur.email,
                telephone: this.fournisseur.telephone || '',
                adresse: this.fournisseur.adresse || '',
                secteurActivite: this.fournisseur.secteurActivite || '',
                registreCommerce: this.fournisseur.registreCommerce || ''
            };
        }
    }

    resetForm() {
        this.formData = {
            raisonSociale: '',
            nif: '',
            email: '',
            telephone: '',
            adresse: '',
            secteurActivite: '',
            registreCommerce: ''
        };
        this.errorMessage = null;
    }

    save() {
        this.errorMessage = null;
        this.loading = true;

        const request = this.mode === 'create'
            ? this.fournisseurService.createFournisseur(this.formData)
            : this.fournisseurService.updateFournisseur(this.fournisseur!.id, this.formData);

        request.subscribe({
            next: () => {
                this.loading = false;
                this.resetForm();
                this.onSave.emit();
                this.visible = false;
                this.visibleChange.emit(false);
            },
            error: (err) => {
                this.errorMessage = err?.error?.message || 'Une erreur est survenue';
                this.loading = false;
            }
        });
    }

    onDialogHide() {
        this.resetForm();
        this.visible = false;
        this.visibleChange.emit(false);
    }
}