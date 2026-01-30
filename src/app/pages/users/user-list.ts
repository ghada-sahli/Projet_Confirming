import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { FormsModule } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { UtilisateurService } from '@/core/services/utilisateur.service';
import { User } from '@/core/models/user.model';
import { UserFormDialog } from './user-form-dialog';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        TagModule,
        DialogModule,
        ToastModule,
        ConfirmDialogModule,
        TooltipModule,
        UserFormDialog
    ],
    templateUrl: './user-list.html',
    providers: [MessageService, ConfirmationService]
})
export class UserList implements OnInit {
    users: User[] = [];
    loading: boolean = false;
    searchValue: string = '';
    
    showDialog: boolean = false;
    selectedUser: User | null = null;
    dialogMode: 'create' | 'edit' = 'create';

    constructor(
        private userService: UtilisateurService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.loading = true;
        this.userService.getAllUtilisateurs().subscribe({
            next: (users: User[]) => {
                this.users = users;
                this.loading = false;
            },
            error: (err: any) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de charger les utilisateurs'
                });
                this.loading = false;
            }
        });
    }

    openCreateDialog() {
        this.dialogMode = 'create';
        this.selectedUser = null;
        this.showDialog = true;
    }

    openEditDialog(user: User) {
        this.dialogMode = 'edit';
        this.selectedUser = user;
        this.showDialog = true;
    }

    onDialogClose() {
        this.showDialog = false;
        this.selectedUser = null;
    }

    onUserSaved() {
        this.showDialog = false;
        this.loadUsers();
        this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Utilisateur enregistré avec succès'
        });
    }

    toggleBlockUser(user: User) {
        const action = user.bloque ? 'débloquer' : 'bloquer';
        
        this.confirmationService.confirm({
            message: `Voulez-vous vraiment ${action} cet utilisateur ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                const method = user.bloque 
                    ? this.userService.debloquerUtilisateur(user.id)
                    : this.userService.bloquerUtilisateur(user.id);
                
                method.subscribe({
                    next: () => {
                        this.loadUsers();
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: `Utilisateur ${action}é avec succès`
                        });
                    },
                    error: (err: any) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: `Impossible de ${action} l'utilisateur`
                        });
                    }
                });
            }
        });
    }

    resetPassword(user: User) {
        this.confirmationService.confirm({
            message: `Réinitialiser le mot de passe de ${user.login} ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.userService.resetPassword(user.login).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: 'Mot de passe réinitialisé'
                        });
                    },
                    error: (err: any) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: 'Impossible de réinitialiser le mot de passe'
                        });
                    }
                });
            }
        });
    }

    getSeverity(statut: string): 'success' | 'danger' | 'warning' | 'info' | 'secondary' | 'contrast' | undefined {
    switch (statut) {
        case 'ACTIF': return 'success';
        case 'INACTIF': return 'danger';
        case 'SUSPENDU': return 'warning';
        default: return 'secondary';
    }
}
}