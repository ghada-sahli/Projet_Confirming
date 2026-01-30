import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { CardModule } from 'primeng/card';
import { AvatarModule } from 'primeng/avatar';
import { DividerModule } from 'primeng/divider';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';

@Component({
    selector: 'app-account',
    standalone: true,
    imports: [
        CommonModule, 
        FormsModule, 
        ButtonModule, 
        InputTextModule, 
        PasswordModule,
        MessageModule,  // ← Pour afficher les messages stylisés
    CardModule,     // ← Pour les cartes PrimeNG
    AvatarModule,
        DividerModule   // ← Pour le séparateur
    ],
    templateUrl: './account.html'
})
export class Account implements OnInit {
    user: User | null = null;
    loading: boolean = false;

    model = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    };

    message: string | null = null;
    error: string | null = null;

    constructor(private auth: AuthService) {}

    ngOnInit() {
        // Charger les infos utilisateur depuis le backend
        this.auth.getUserInfo().subscribe({
            next: (user) => this.user = user,
            error: (err) => {
                console.error('Erreur chargement utilisateur', err);
                this.user = this.auth.getCurrentUser(); // Fallback sur localStorage
            }
        });
    }

    changePassword() {
        this.message = null;
        this.error = null;

        // Validation
        if (!this.model.oldPassword || !this.model.newPassword || !this.model.confirmPassword) {
            this.error = 'Tous les champs sont obligatoires.';
            return;
        }

        if (this.model.newPassword !== this.model.confirmPassword) {
            this.error = 'Les nouveaux mots de passe ne correspondent pas.';
            return;
        }

        if (this.model.newPassword.length < 8) {
            this.error = 'Le mot de passe doit contenir au moins 8 caractères.';
            return;
        }

        this.loading = true;

        const req = {
            ancienMotDePasse: this.model.oldPassword,
            nouveauMotDePasse: this.model.newPassword,
            confirmationMotDePasse: this.model.confirmPassword
        };

        this.auth.changePassword(req).subscribe({
            next: (res) => {
                this.message = res?.message || 'Mot de passe changé avec succès !';
                this.model.oldPassword = '';
                this.model.newPassword = '';
                this.model.confirmPassword = '';
                this.loading = false;

                // Mettre à jour premiereConnexion à false
                if (this.user) {
                    this.user.premiereConnexion = false;
                }
            },
            error: (err) => {
                this.error = err?.error?.message || 'Erreur lors du changement de mot de passe.';
                this.loading = false;
            }
        });
    }
}