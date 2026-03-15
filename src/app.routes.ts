import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { authGuard } from './app/core/guards/auth.guard';
import { adminGuard } from './app/core/guards/admin.guard';
import { adminOrAgentGuard } from './app/core/guards/admin-or-agent.guard';

export const appRoutes: Routes = [
    // Routes sans layout (login, landing, etc.)
    {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        loadChildren: () => import('./app/pages/auth/auth.routes')
    },
    {
        path: 'landing',
        component: Landing
    },

    // Routes avec layout (protégées par authGuard)
    {
        path: '',
        component: AppLayout,
        canActivate: [authGuard],
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'account',
                loadComponent: () => import('./app/pages/account/account').then(m => m.Account)
            },
            
            // ========== GESTION DES UTILISATEURS ==========
            {
                path: 'users/administrateurs',
                loadComponent: () => import('./app/pages/users/user-list').then(m => m.UserList),
                data: { typeFilter: 'ADMINISTRATEUR' },
                canActivate: [adminOrAgentGuard]
            },
            {
                path: 'users/agents',
                loadComponent: () => import('./app/pages/users/user-list').then(m => m.UserList),
                data: { typeFilter: 'AGENT_BANCAIRE' },
                canActivate: [adminOrAgentGuard]
            },
            {
                path: 'users/clients',
                loadComponent: () => import('./app/pages/users/user-list').then(m => m.UserList),
                data: { typeFilter: 'DONNEUR_ORDRE' },
                canActivate: [adminOrAgentGuard]
            },
            {
                path: 'users/fournisseurs',
                loadComponent: () => import('./app/pages/users/user-list').then(m => m.UserList),
                data: { typeFilter: 'FOURNISSEUR' },
                canActivate: [adminOrAgentGuard]
            },
            {
                path: 'users',
                redirectTo: 'users/administrateurs',
                pathMatch: 'full'
            },
            
            // ========== MES FOURNISSEURS (CLIENT) ==========
            {
                path: 'mes-fournisseurs',
                loadComponent: () => import('./app/pages/fournisseurs/fournisseur-list.component')
                    .then(m => m.FournisseurListComponent),
                canActivate: [authGuard]
            },
            
            // ========== LOTS DE FACTURES (CLIENT) ========== ✅ NOUVEAU
            {
                path: 'lots',
                canActivate: [authGuard],
                children: [
                    {
                        path: '',
                        loadComponent: () => import('./app/pages/lots/lot-list/lot-list')
                            .then(m => m.LotListComponent)
                    },
                    {
                        path: 'creer',
                        loadComponent: () => import('./app/pages/lots/lot-create/lot-create')
                            .then(m => m.LotCreateComponent)
                    },
                    {
                        path: ':numeroLot',
                        loadComponent: () => import('./app/pages/lots/lot-detail/lot-detail')
                            .then(m => m.LotDetailComponent)
                    }
                ]
            },
            
            // ========== GESTION ==========
            {
                path: 'groupes',
                loadComponent: () => import('./app/pages/groupes/groupe-list').then(m => m.GroupeList),
                canActivate: [adminOrAgentGuard]
            },
            {
                path: 'parametres',
                loadComponent: () => import('./app/pages/parametres/parametre-list').then(m => m.ParametreList),
                canActivate: [adminGuard]
            },
            
            // ========== AUTRES ==========
            {
                path: 'uikit',
                loadChildren: () => import('./app/pages/uikit/uikit.routes')
            },
            {
                path: 'documentation',
                component: Documentation
            },
            {
                path: 'pages',
                loadChildren: () => import('./app/pages/pages.routes')
            }
        ]
    },

    // ========== 404 ==========
    {
        path: 'notfound',
        component: Notfound
    },
    {
        path: '**',
        redirectTo: '/notfound'
    }
];