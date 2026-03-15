import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MultiSelectModule } from 'primeng/multiselect';
import { TagModule } from 'primeng/tag';
import { FormsModule } from '@angular/forms';
import { GroupeService } from '../../core/services/groupe.service';
import { UtilisateurService } from '../../core/services/utilisateur.service';
import { inject } from '@angular/core';

@Component({
    selector: 'app-groupe-users-manager',
    standalone: true,
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        DialogModule,
        MultiSelectModule,
        TagModule,
        FormsModule
    ],
    templateUrl: './groupe-users-manager.html'
})
export class GroupeUsersManager implements OnInit, OnChanges {
    @Input() groupe: any = null;
    @Output() onUpdate = new EventEmitter<void>();

    usersInGroupe: any[] = [];
    allUsers: any[] = [];
    availableUsers: any[] = [];
    selectedUsers: any[] = [];
    
    loading: boolean = false;
    showAddDialog: boolean = false;

    // Use functional inject to avoid requiring emitDecoratorMetadata for constructor params
    private groupeService = inject(GroupeService);
    private utilisateurService = inject(UtilisateurService);

    ngOnInit() {
        // don't assume `groupe` is set at construction time; loadUsers is guarded
        if (this.groupe && this.groupe.id) {
            this.loadUsers();
        }
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['groupe'] && changes['groupe'].currentValue) {
            // When the parent sets/changes the groupe input, (re)load users
            this.loadUsers();
        }
    }

    loadUsers() {
        // Guard against missing groupe (parent may initialize the child before providing the input)
        if (!this.groupe || !this.groupe.id) {
            this.loading = false;
            return;
        }

        this.loading = true;

        // Charger les utilisateurs du groupe
        this.groupeService.getUsersByGroupe(this.groupe.id).subscribe({
            next: (users) => {
                this.usersInGroupe = users;
                this.loadAllUsers();
            },
            error: () => {
                this.loading = false;
            }
        });
    }

   loadAllUsers() {
    this.utilisateurService.getAllUtilisateurs().subscribe({
        next: (users) => {
            console.log('✅ Tous les utilisateurs reçus:', users);
            console.log('✅ Nombre total:', users.length);
            
            this.allUsers = users;
            
            console.log('👥 Utilisateurs dans le groupe:', this.usersInGroupe);
            console.log('👥 IDs dans le groupe:', this.usersInGroupe.map(u => u.id));
            
            // Filtrer les utilisateurs déjà dans le groupe
            this.availableUsers = users.filter(u => {
                const isInGroup = this.usersInGroupe.some(ug => ug.id === u.id);
                console.log(`User ${u.login} (id: ${u.id}) - Dans le groupe: ${isInGroup}`);
                return !isInGroup;
            });
            
            console.log('✅ Utilisateurs disponibles après filtre:', this.availableUsers);
            console.log('✅ Nombre disponibles:', this.availableUsers.length);
            
            this.loading = false;
        },
        error: (err) => {
            console.error('❌ Erreur chargement utilisateurs:', err);
            this.loading = false;
        }
    });
}

    openAddDialog() {
    this.selectedUsers = [];
    console.log('📋 Utilisateurs disponibles:', this.availableUsers);
    console.log('📋 Premier utilisateur (clés):', Object.keys(this.availableUsers[0] || {}));
    console.log('📋 Premier utilisateur complet:', this.availableUsers[0]);
    this.showAddDialog = true;
}

    addUsers() {
        if (this.selectedUsers.length === 0) return;

        const userIds = this.selectedUsers.map(u => u.id);
        
        this.groupeService.addUsersToGroupe(this.groupe.id, userIds).subscribe({
            next: () => {
                this.showAddDialog = false;
                this.loadUsers();
                this.onUpdate.emit();
            }
        });
    }

    removeUser(user: any) {
        this.groupeService.removeUserFromGroupe(this.groupe.id, user.id).subscribe({
            next: () => {
                this.loadUsers();
                this.onUpdate.emit();
            }
        });
    }
}