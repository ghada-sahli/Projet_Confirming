import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { CardModule } from 'primeng/card';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-change-password',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ButtonModule,
        PasswordModule,
        MessageModule,
        CardModule
    ],
    templateUrl: './change-password.html'
})
export class ChangePassword implements OnInit {
    model = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    };

    loading: boolean = false;
    errorMessage: string | null = null;
    userName: string = '';

    constructor(
        private auth: AuthService,
        private router: Router
    ) {}

    ngOnInit() {
        const user = this.auth.getCurrentUser();
        this.userName = user?.login || '';

        // ✅ Utiliser directement le user stocké en localStorage
        // Plus besoin de faire une requête HTTP vers un endpoint inexistant
        if (!user?.premiereConnexion) {
            this.router.navigate(['/dashboard']);
        }
    }

    onSubmit() {
        this.errorMessage = null;

        if (!this.model.oldPassword || !this.model.newPassword || !this.model.confirmPassword) {
            this.errorMessage = 'Tous les champs sont obligatoires';
            return;
        }

        if (this.model.newPassword !== this.model.confirmPassword) {
            this.errorMessage = 'Les mots de passe ne correspondent pas';
            return;
        }

        if (this.model.newPassword.length < 8) {
            this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères';
            return;
        }

        this.loading = true;

        const request = {
            ancienMotDePasse: this.model.oldPassword,
            nouveauMotDePasse: this.model.newPassword,
            confirmationMotDePasse: this.model.confirmPassword
        };

        this.auth.changePassword(request).subscribe({
            next: (response) => {
                this.loading = false;

                // ✅ Mettre à jour le user local avec premiereConnexion = false
                const user = this.auth.getCurrentUser();
                if (user) {
                    user.premiereConnexion = false;
                }

                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.loading = false;
                this.errorMessage = err.error?.message || 'Erreur lors du changement de mot de passe';
            }
        });
    }

    logout() {
        this.auth.logout();
    }
}