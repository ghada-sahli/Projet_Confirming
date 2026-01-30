import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { authGuard } from './app/core/guards/auth.guard';
import { adminGuard } from './app/core/guards/admin.guard';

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
        canActivate: [authGuard],  // ← Protège toutes les routes enfants
        children: [
            { 
                path: 'dashboard', 
                component: Dashboard 
            },
            { 
                path: 'account',
                loadComponent: () => import('./app/pages/account/account').then(m => m.Account)
            },
            { 
                path: 'users',
                loadComponent: () => import('./app/pages/users/user-list').then(m => m.UserList),
                canActivate: [adminGuard]  // ← PROTECTION ADMIN UNIQUEMENT
            },
            { 
    path: 'groupes',
    loadComponent: () => import('./app/pages/groupes/groupe-list').then(m => m.GroupeList),
    canActivate: [adminGuard]
},
            { 
            path: 'parametres',  // ← AJOUTEZ CETTE ROUTE
            loadComponent: () => import('./app/pages/parametres/parametre-list').then(m => m.ParametreList),
            canActivate: [adminGuard]  // ← Accessible uniquement aux admins
        },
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
    
    // 404
    { 
        path: 'notfound', 
        component: Notfound 
    },
    { 
        path: '**', 
        redirectTo: '/notfound' 
    }
];