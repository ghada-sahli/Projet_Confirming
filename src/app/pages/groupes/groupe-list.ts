import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { GroupeService } from '../../core/services/groupe.service';
import { GroupeFormDialog } from './groupe-form-dialog';
import { GroupeUsersManager } from './groupe-users-manager';
import { FormsModule } from '@angular/forms';


@Component({
    selector: 'app-groupe-list',
    standalone: true,
    imports: [
    CommonModule,
    TableModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    TagModule,
    TooltipModule,
    DialogModule,
    ToastModule,
    ConfirmDialogModule,
    GroupeFormDialog,
    GroupeUsersManager
    ],
    templateUrl: './groupe-list.html',
    providers: [MessageService, ConfirmationService]
})
export class GroupeList implements OnInit {
    groupes: any[] = [];
    loading: boolean = false;
    searchValue: string = '';
    
    showDialog: boolean = false;
    showManageUsersDialog: boolean = false;  // ← AJOUT
    selectedGroupe: any = null;
    dialogMode: 'create' | 'edit' = 'create';

    constructor(
        private groupeService: GroupeService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.loadGroupes();
    }

    loadGroupes() {
        this.loading = true;
        this.groupeService.getAllGroupesWithUsers().subscribe({  // ← MODIFIÉ
            next: (groupes) => {
                this.groupes = groupes;
                this.loading = false;
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger les groupes'
                });
                this.loading = false;
            }
        });
    }

    openCreateDialog() {
        this.dialogMode = 'create';
        this.selectedGroupe = null;
        this.showDialog = true;
    }

    openEditDialog(groupe: any) {
        this.dialogMode = 'edit';
        this.selectedGroupe = groupe;
        this.showDialog = true;
    }

    onDialogClose() {
        this.showDialog = false;
        this.selectedGroupe = null;
    }

    onGroupeSaved() {
        this.showDialog = false;
        this.loadGroupes();
        this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Groupe enregistré avec succès'
        });
    }

    // ← NOUVELLES MÉTHODES
    openManageUsersDialog(groupe: any) {
        this.selectedGroupe = groupe;
        this.showManageUsersDialog = true;
    }

    onManageUsersDialogClose() {
        this.showManageUsersDialog = false;
        this.selectedGroupe = null;
    }

    onUsersUpdated() {
        this.loadGroupes();
        this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Utilisateurs mis à jour'
        });
    }

    toggleActivation(groupe: any) {
        const action = groupe.actif ? 'désactiver' : 'activer';
        
        this.confirmationService.confirm({
            message: `Voulez-vous vraiment ${action} ce groupe ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.groupeService.toggleActivation(groupe.id, !groupe.actif).subscribe({
                    next: () => {
                        this.loadGroupes();
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: `Groupe ${action}é avec succès`
                        });
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: `Impossible de ${action} le groupe`
                        });
                    }
                });
            }
        });
    }

    getSeverity(actif: boolean): 'success' | 'danger' {
        return actif ? 'success' : 'danger';
    }
}