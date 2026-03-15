import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

// ✅ IMPORTS PRIMENG V20
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { SelectModule } from 'primeng/select';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

import { MessageService, ConfirmationService } from 'primeng/api';
import { UtilisateurService } from '@/core/services/utilisateur.service';
import { FournisseurService } from '@/core/services/fournisseur.service';  // ✅ AJOUTÉ
import { User } from '@/core/models/user.model';
import { Client } from '@/core/models/fournisseur.model';  // ✅ AJOUTÉ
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
        SelectModule,
        ProgressSpinnerModule,
        UserFormDialog
    ],
    templateUrl: './user-list.html',
    providers: [MessageService, ConfirmationService]
})
export class UserList implements OnInit {
    users: User[] = [];
    filteredUsers: User[] = [];
    loading: boolean = false;
    searchValue: string = '';

    typeFilter: string | null = null;
    pageTitle: string = 'Gestion des Utilisateurs';
    pageIcon: string = 'pi-users';

    showDialog: boolean = false;
    selectedUser: User | null = null;
    dialogMode: 'create' | 'edit' = 'create';

    // ✅ NOUVEAU : Pour afficher les clients associés
    clientsMap: Map<number, Client[]> = new Map();
    loadingClients: Set<number> = new Set();

    constructor(
        private userService: UtilisateurService,
        private fournisseurService: FournisseurService,  // ✅ AJOUTÉ
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute
    ) { }

    ngOnInit() {
        this.route.data.subscribe(data => {
            this.typeFilter = data['typeFilter'] || null;
            this.updatePageInfo();
        });
        
        this.loadUsers();
    }

    updatePageInfo() {
        const titles: Record<string, { title: string; icon: string }> = {
            'ADMINISTRATEUR': { title: 'Administrateurs', icon: 'pi-shield' },
            'AGENT_BANCAIRE': { title: 'Agents Bancaires', icon: 'pi-briefcase' },
            'DONNEUR_ORDRE': { title: 'Donneurs d\'Ordre', icon: 'pi-building' },
            'FOURNISSEUR': { title: 'Fournisseurs', icon: 'pi-truck' }
        };

        if (this.typeFilter && titles[this.typeFilter]) {
            this.pageTitle = titles[this.typeFilter].title;
            this.pageIcon = titles[this.typeFilter].icon;
        } else {
            this.pageTitle = 'Tous les Utilisateurs';
            this.pageIcon = 'pi-users';
        }
    }

    loadUsers() {
        this.loading = true;
        this.userService.getAllUtilisateurs().subscribe({
            next: (users: User[]) => {
                this.users = users.sort((a, b) => {
                    const dateA = new Date(a.dateCreation || 0).getTime();
                    const dateB = new Date(b.dateCreation || 0).getTime();
                    return dateB - dateA;
                });
                this.applyFilters();
                
                // ✅ NOUVEAU : Charger les clients pour chaque fournisseur
                if (this.typeFilter === 'FOURNISSEUR') {
                    this.loadClientsForAllFournisseurs();
                }
                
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

    // ✅ NOUVEAU : Charger les clients pour tous les fournisseurs
    loadClientsForAllFournisseurs() {
        this.filteredUsers.forEach(user => {
            this.loadClientsForFournisseur(user.id);
        });
    }

    // ✅ NOUVEAU : Charger les clients d'un fournisseur spécifique
    loadClientsForFournisseur(fournisseurId: number) {
        this.loadingClients.add(fournisseurId);
        
        this.fournisseurService.getClientsByFournisseur(fournisseurId).subscribe({
            next: (clients) => {
                this.clientsMap.set(fournisseurId, clients);
                this.loadingClients.delete(fournisseurId);
            },
            error: (err) => {
                console.error(`Erreur chargement clients du fournisseur ${fournisseurId}`, err);
                this.loadingClients.delete(fournisseurId);
            }
        });
    }

    // ✅ NOUVEAU : Obtenir les clients d'un fournisseur
    getClients(fournisseurId: number): Client[] {
        return this.clientsMap.get(fournisseurId) || [];
    }

    // ✅ NOUVEAU : Vérifier si les clients sont en cours de chargement
    isLoadingClients(fournisseurId: number): boolean {
        return this.loadingClients.has(fournisseurId);
    }

    applyFilters() {
        this.filteredUsers = this.users.filter(user => {
            const matchesType = !this.typeFilter || 
                               user.typeUtilisateur === this.typeFilter;

            const matchesSearch = !this.searchValue || 
                user.login.toLowerCase().includes(this.searchValue.toLowerCase()) ||
                user.email.toLowerCase().includes(this.searchValue.toLowerCase());

            return matchesType && matchesSearch;
        });
    }

    getActiveCount(): number {
        return this.filteredUsers.filter(u => u.statut === 'ACTIF' && !u.bloque).length;
    }

    getBlockedCount(): number {
        return this.filteredUsers.filter(u => u.bloque).length;
    }

    getTotalCount(): number {
        return this.filteredUsers.length;
    }

    getActivePercentage(): number {
        if (this.filteredUsers.length === 0) return 0;
        return Math.round((this.getActiveCount() / this.filteredUsers.length) * 100);
    }

    getTypeLabel(type: string): string {
        const labels: Record<string, string> = {
            'ADMINISTRATEUR': 'Admin',
            'AGENT_BANCAIRE': 'Agent',
            'DONNEUR_ORDRE': 'Client',
            'FOURNISSEUR': 'Fournisseur'
        };
        return labels[type] || type;
    }

    getTypeSeverity(type: string): 'success' | 'danger' | 'warn' | 'info' | 'secondary' | 'contrast' | undefined {
        const severities: Record<string, any> = {
            'ADMINISTRATEUR': 'danger',
            'AGENT_BANCAIRE': 'info',
            'DONNEUR_ORDRE': 'success',
            'FOURNISSEUR': 'warn'
        };
        return severities[type] || 'secondary';
    }

    getTypeIcon(type: string): string {
        const icons: Record<string, string> = {
            'ADMINISTRATEUR': 'pi-shield',
            'AGENT_BANCAIRE': 'pi-briefcase',
            'DONNEUR_ORDRE': 'pi-building',
            'FOURNISSEUR': 'pi-truck'
        };
        return icons[type] || 'pi-user';
    }

    getSeverity(statut: string): 'success' | 'danger' | 'warn' | 'info' | 'secondary' | 'contrast' | undefined {
        switch (statut) {
            case 'ACTIF': return 'success';
            case 'INACTIF': return 'secondary';
            case 'SUSPENDU': return 'danger';
            default: return 'secondary';
        }
    }

    getStatutIcon(statut: string): string {
        switch (statut) {
            case 'ACTIF': return 'pi-check-circle';
            case 'INACTIF': return 'pi-minus-circle';
            case 'SUSPENDU': return 'pi-ban';
            default: return 'pi-circle';
        }
    }

    openCreateDialog() {
        this.dialogMode = 'create';
        this.selectedUser = null;
        this.showDialog = true;
    }

    openEditDialog(user: User) {
        this.dialogMode = 'edit';
        this.selectedUser = { ...user };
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
            message: `Voulez-vous vraiment ${action} l'utilisateur ${user.login} ?`,
            header: 'Confirmation',
            icon: 'pi pi-exclamation-triangle',
            acceptButtonStyleClass: user.bloque ? 'p-button-success' : 'p-button-danger',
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
            icon: 'pi pi-question-circle',
            acceptButtonStyleClass: 'p-button-danger',
            accept: () => {
                this.userService.resetPassword(user.login).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: 'Mot de passe réinitialisé avec succès'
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
}