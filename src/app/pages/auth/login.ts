import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { MessageModule } from 'primeng/message';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { AuthService } from '@/core/services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        PasswordModule,
        FormsModule,
        RouterModule,
        RippleModule,
        MessageModule, // ← Ajouté pour afficher les erreurs
        AppFloatingConfigurator
    ],
    templateUrl: './login.html'
})
export class Login {
    loginValue: string = '';
    password: string = '';
    checked: boolean = false;
    loading: boolean = false;
    errorMessage: string | null = null;
    returnUrl: string | null = null;

    constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || null;
    }

    onSubmit() {
    if (!this.loginValue || !this.password) {
        this.errorMessage = 'Veuillez remplir tous les champs';
        return;
    }

    this.errorMessage = null;
    this.loading = true;

    this.auth.login({ 
        login: this.loginValue, 
        motDePasse: this.password 
    }).subscribe({
        next: (response) => {
            // Vérifier si c'est la première connexion
            this.auth.doitChangerMotDePasse().subscribe({
                next: (result) => {
                    this.loading = false;
                    if (result.doitChanger) {
    this.router.navigate(['/auth/change-password']);
} else {
    this.router.navigate([this.returnUrl || '/dashboard']);  // ← CORRECTION
}
                },
                error: () => {
                    // En cas d'erreur, rediriger quand même vers le dashboard
                    this.loading = false;
                    this.router.navigate([this.returnUrl || '/dashboard']);  // ← ET ICI
                }
            });
        },
        error: (err) => {
            console.error('Échec de connexion', err);
            this.loading = false;
            
            // Gérer les différents types d'erreurs
            if (err.error?.details) {
                this.errorMessage = err.error.details;
            } else if (err.error?.message) {
                this.errorMessage = err.error.message;
            } else if (err.status === 401) {
                this.errorMessage = 'Login ou mot de passe incorrect';
            } else if (err.status === 0) {
                this.errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré.';
            } else {
                this.errorMessage = 'Une erreur est survenue lors de la connexion';
            }
        }
    });
    }
}