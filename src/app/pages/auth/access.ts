import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-access',
    standalone: true,
    imports: [ButtonModule, RouterModule],
    template: `
        <div class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, #E31E24 10%, rgba(227, 30, 36, 0) 30%)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px; text-align: center;">
                        <i class="pi pi-lock text-7xl mb-6" style="color: #E31E24;"></i>
                        
                        <div class="text-surface-900 dark:text-surface-0 text-4xl font-bold mb-4">
                            Accès Refusé
                        </div>
                        
                        <div class="text-muted-color font-medium text-lg mb-8">
                            Vous n'avez pas les permissions nécessaires pour accéder à cette page.
                        </div>

                        <div class="text-600 mb-8">
                            Cette page est réservée aux administrateurs uniquement.
                        </div>

                        <div class="flex gap-4 justify-content-center">
                            <p-button 
                                label="Retour au Dashboard" 
                                icon="pi pi-home"
                                styleClass="p-button-danger"
                                routerLink="/dashboard"
                            ></p-button>
                            
                            <p-button 
                                label="Se déconnecter" 
                                icon="pi pi-sign-out"
                                severity="secondary"
                                [outlined]="true"
                                routerLink="/auth/login"
                            ></p-button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class Access { }