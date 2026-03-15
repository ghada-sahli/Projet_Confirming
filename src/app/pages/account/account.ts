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
import { TagModule } from 'primeng/tag';
import { FloatLabelModule } from 'primeng/floatlabel';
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
        MessageModule,
        CardModule,
        AvatarModule,
        DividerModule,
        TagModule,
        FloatLabelModule
    ],
    templateUrl: './account.html',
    styleUrls: ['./account.component.scss']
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
        this.loadUserInfo();
    }

    /**
     * Charger les informations utilisateur
     */
    loadUserInfo() {
        this.auth.getUserInfo().subscribe({
            next: (user) => {
                this.user = user;
                console.log('👤 Utilisateur chargé:', user);
            },
            error: (err) => {
                console.error('❌ Erreur chargement utilisateur:', err);
                this.user = this.auth.getCurrentUser();
            }
        });
    }

    /**
     * Obtenir les initiales pour l'avatar
     */
    getUserInitials(): string {
        if (!this.user) return '?';
        
        // Pour Admin et Agent Bancaire
        if (this.user.typeUtilisateur === 'ADMINISTRATEUR' || 
            this.user.typeUtilisateur === 'AGENT_BANCAIRE') {
            const nom = (this.user as any).nom || '';
            const prenom = (this.user as any).prenom || '';
            
            if (prenom && nom) {
                return (prenom.charAt(0) + nom.charAt(0)).toUpperCase();
            }
            return this.user.login.substring(0, 2).toUpperCase();
        }
        
        // Pour Donneur d'Ordre et Fournisseur
        if (this.user.typeUtilisateur === 'DONNEUR_ORDRE' || 
            this.user.typeUtilisateur === 'FOURNISSEUR') {
            const raisonSociale = (this.user as any).raisonSociale || '';
            return raisonSociale ? raisonSociale.substring(0, 2).toUpperCase() : 
                   this.user.login.substring(0, 2).toUpperCase();
        }
        
        return this.user.login.substring(0, 2).toUpperCase();
    }

    /**
     * Obtenir le nom complet ou raison sociale
     */
    getFullName(): string {
        if (!this.user) return 'Utilisateur';
        
        // Pour Admin et Agent Bancaire
        if (this.user.typeUtilisateur === 'ADMINISTRATEUR' || 
            this.user.typeUtilisateur === 'AGENT_BANCAIRE') {
            const nom = (this.user as any).nom || '';
            const prenom = (this.user as any).prenom || '';
            
            if (prenom && nom) {
                return `${prenom} ${nom}`;
            }
            return this.user.login;
        }
        
        // Pour Donneur d'Ordre et Fournisseur
        if (this.user.typeUtilisateur === 'DONNEUR_ORDRE' || 
            this.user.typeUtilisateur === 'FOURNISSEUR') {
            return (this.user as any).raisonSociale || this.user.login;
        }
        
        return this.user.login;
    }

    /**
     * Obtenir le label du type d'utilisateur
     */
    getTypeLabel(): string {
        if (!this.user) return '';
        
        const labels: Record<string, string> = {
            'ADMINISTRATEUR': 'Administrateur',
            'AGENT_BANCAIRE': 'Agent Bancaire',
            'DONNEUR_ORDRE': 'Donneur d\'Ordre',
            'FOURNISSEUR': 'Fournisseur'
        };
        
        return labels[this.user.typeUtilisateur] || this.user.typeUtilisateur;
    }

    /**
     * Obtenir la sévérité du badge selon le type
     */
    getTypeSeverity(): 'success' | 'info' | 'warn' | 'danger' {
        if (!this.user) return 'info';
        
        const severities: Record<string, 'success' | 'info' | 'warn' | 'danger'> = {
            'ADMINISTRATEUR': 'danger',
            'AGENT_BANCAIRE': 'info',
            'DONNEUR_ORDRE': 'warn',
            'FOURNISSEUR': 'success'
        };
        
        return severities[this.user.typeUtilisateur] || 'info';
    }

    /**
     * Calculer le nombre de jours depuis la création du compte
     */
    getDaysSinceCreation(): number {
        if (!this.user?.dateCreation) return 0;
        
        console.log('🔍 Date brute depuis backend:', this.user.dateCreation);
        
        const creationDate = new Date(this.user.dateCreation);
        const today = new Date();
        
        console.log('📅 Date création parsée:', creationDate);
        console.log('📅 Date actuelle:', today);
        
        // Réinitialiser les heures pour comparer uniquement les jours
        creationDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);
        
        const diffTime = Math.abs(today.getTime() - creationDate.getTime());
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        console.log('⏱️ Différence en millisecondes:', diffTime);
        console.log('📊 Nombre de jours calculé:', diffDays);
        
        return diffDays;
    }

    /**
     * Changer le mot de passe
     */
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

        // Validation force du mot de passe
        if (!this.isPasswordStrong(this.model.newPassword)) {
            this.error = 'Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre.';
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
                this.resetForm();
                this.loading = false;

                // Recharger les infos utilisateur pour mettre à jour dateModificationPassword
                this.loadUserInfo();

                // Effacer le message après 5 secondes
                setTimeout(() => {
                    this.message = null;
                }, 5000);
            },
            error: (err) => {
                this.error = err?.error?.message || 'Erreur lors du changement de mot de passe.';
                this.loading = false;

                // Effacer l'erreur après 5 secondes
                setTimeout(() => {
                    this.error = null;
                }, 5000);
            }
        });
    }

    /**
     * Vérifier la force du mot de passe
     */
    private isPasswordStrong(password: string): boolean {
        const hasLowerCase = /[a-z]/.test(password);
        const hasUpperCase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        
        return hasLowerCase && hasUpperCase && hasNumber;
    }

    /**
     * Réinitialiser le formulaire
     */
    private resetForm() {
        this.model = {
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        };
    }
}
