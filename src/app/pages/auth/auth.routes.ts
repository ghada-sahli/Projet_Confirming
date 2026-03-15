import { Routes } from '@angular/router';
import { Access } from './access';
import { Login } from './login';
import { Error } from './error';

export default [
    { path: 'access', component: Access },
    { path: 'error', component: Error },
    { path: 'login', component: Login },
    { 
        path: 'change-password',  // ← AJOUTEZ CETTE ROUTE
        loadComponent: () => import('./change-password').then(m => m.ChangePassword) 
    },
] as Routes;
