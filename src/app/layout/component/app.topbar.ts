import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '../service/layout.service';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ConfirmationService } from 'primeng/api';  // ← AJOUT
import { ConfirmDialogModule } from 'primeng/confirmdialog';  // ← AJOU

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [RouterModule, CommonModule, StyleClassModule, AppConfigurator, ConfirmDialogModule],
    templateUrl: './app.topbar.html',
    providers: [ConfirmationService]  
})
export class AppTopbar {
    items!: MenuItem[];

    showBadge: boolean = false;

    constructor(public layoutService: LayoutService, private router: Router, private auth: AuthService, private confirmationService: ConfirmationService) {
        this.showBadge = !!this.auth.isLoggedIn();
        // subscribe to auth changes if needed in future
        this.auth.currentUser$?.subscribe((u) => {
            this.showBadge = !!u;
        });
    }

    goToProfile() {
        // route was changed to 'account' (lazy loaded). Navigate there instead of '/profile'
        this.router.navigate(['/account']);
    }

    toggleDarkMode() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }
      logout() {
        this.confirmationService.confirm({
            message: 'Êtes-vous sûr de vouloir vous déconnecter ?',
            header: 'Confirmation de déconnexion',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Oui, déconnecter',
            rejectLabel: 'Annuler',
            acceptButtonStyleClass: 'p-button-danger',
            accept: () => {
                this.auth.logout();
            }
        });
    }
}

