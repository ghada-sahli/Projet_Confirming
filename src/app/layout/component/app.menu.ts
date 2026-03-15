import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    templateUrl: './app.menu.html'
})
export class AppMenu implements OnInit {
    model: MenuItem[] = [];

    constructor(private auth: AuthService) { }

    ngOnInit() {
        const user = this.auth.getCurrentUser();
        const isAdmin = user?.typeUtilisateur === 'ADMINISTRATEUR';
        const isAgentBancaire = user?.typeUtilisateur === 'AGENT_BANCAIRE';
        const isDonneurOrdre = user?.typeUtilisateur === 'DONNEUR_ORDRE';
        const isFournisseur = user?.typeUtilisateur === 'FOURNISSEUR';
        
        const canManageUsers = isAdmin || isAgentBancaire;

        this.model = [
            // ========== DASHBOARD ==========
            {
                label: 'HOME',
                items: [
                    { 
                        label: 'Dashboard', 
                        icon: 'pi pi-fw pi-home', 
                        routerLink: ['/dashboard'] 
                    }
                ]
            },
            
            // ========== GESTION (Admin + Agent Bancaire) ==========
            ...(canManageUsers ? [{
                label: 'GESTION',
                items: [
                    { 
                        label: 'Utilisateurs', 
                        icon: 'pi pi-fw pi-users',
                        items: [
                            {
                                label: 'Administrateurs',
                                icon: 'pi pi-fw pi-shield',
                                routerLink: ['/users/administrateurs']
                            },
                            {
                                label: 'Agents Bancaires',
                                icon: 'pi pi-fw pi-briefcase',
                                routerLink: ['/users/agents']
                            },
                            {
                                label: 'Clients',
                                icon: 'pi pi-fw pi-building',
                                routerLink: ['/users/clients']
                            },
                            {
                                label: 'Fournisseurs',
                                icon: 'pi pi-fw pi-truck',
                                routerLink: ['/users/fournisseurs']
                            }
                        ]
                    },
                    { 
                        label: 'Groupes', 
                        icon: 'pi pi-fw pi-sitemap', 
                        routerLink: ['/groupes'] 
                    },
                    ...(isAdmin ? [{
                        label: 'Paramètres', 
                        icon: 'pi pi-fw pi-cog', 
                        routerLink: ['/parametres']
                    }] : [])
                ]
            }] : []),

            // ========== MES DONNÉES (Client uniquement) ==========
            ...(isDonneurOrdre ? [{
                label: 'MES DONNÉES',
                items: [
                    {
                        label: 'Mes Fournisseurs',
                        icon: 'pi pi-fw pi-truck',
                        routerLink: ['/mes-fournisseurs']
                    },
                    {
                        label: 'Mes Lots',
                        icon: 'pi pi-fw pi-inbox',
                        routerLink: ['/lots']
                    }
                ]
            }] : []),

            // ========== VALIDATION (Agent Bancaire) ==========
            // ✅ CORRIGÉ : routerLink vers /lots (isAgent détecté dans le composant)
            ...(isAgentBancaire ? [{
                label: 'VALIDATION',
                items: [
                    {
                        label: 'Lots en attente',
                        icon: 'pi pi-fw pi-clock',
                        routerLink: ['/lots']
                    }
                ]
            }] : []),

            // ========== MES FACTURES (Fournisseur uniquement) ==========
            ...(isFournisseur ? [{
                label: 'MES FACTURES',
                items: [
                    {
                        label: 'Mes Factures',
                        icon: 'pi pi-fw pi-file',
                        routerLink: ['/factures/fournisseur']
                    }
                ]
            }] : []),

            // ========== UI COMPONENTS ==========
            {
                label: 'UI COMPONENTS',
                items: [
                    { 
                        label: 'Form Layout', 
                        icon: 'pi pi-fw pi-id-card', 
                        routerLink: ['/uikit/formlayout'] 
                    },
                    { 
                        label: 'Input', 
                        icon: 'pi pi-fw pi-check-square', 
                        routerLink: ['/uikit/input'] 
                    },
                    { 
                        label: 'Button', 
                        icon: 'pi pi-fw pi-mobile', 
                        routerLink: ['/uikit/button'] 
                    },
                    { 
                        label: 'Table', 
                        icon: 'pi pi-fw pi-table', 
                        routerLink: ['/uikit/table'] 
                    }
                ]
            },
            
            // ========== PAGES AUTH ==========
            {
                label: 'PAGES',
                items: [
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        items: [
                            {
                                label: 'Login',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    }
                ]
            }
        ];
    }
}