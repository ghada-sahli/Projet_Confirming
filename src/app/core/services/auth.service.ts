import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/login.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Charger l'utilisateur depuis le localStorage au démarrage
    this.loadUserFromStorage();
  }

  /**
   * Connexion utilisateur
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        // Stocker le token
        this.setToken(response.token);
        
        // Stocker les infos utilisateur
        const user: User = {
          id: response.id,
          login: response.login,
          email: response.email,
          typeUtilisateur: response.typeUtilisateur,
          statut: 'ACTIF',
          premiereConnexion: false, // On récupérera ça plus tard
          bloque: false,
          nombreTentativesEchouees: 0,
          dateCreation: new Date().toISOString(),
          groupe: response.groupeId ? {
            id: response.groupeId,
            nomGroupe: response.groupeNom!,
          } : undefined,
          banque: response.banqueId ? {
            id: response.banqueId,
            nom: response.banqueNom!,
            code: response.banqueCode!,
          } : undefined
        };
        
        this.setUser(user);
      })
    );
  }

  /**
   * Déconnexion
   */
logout(): void {
  // Appeler le backend pour logger la déconnexion
  this.http.post(`${this.apiUrl}/auth/logout`, {}).subscribe({
    next: () => {
      console.log('✅ Déconnexion backend réussie');
    },
    error: (err) => {
      console.error('⚠️ Erreur backend lors de la déconnexion:', err);
      // On continue quand même la déconnexion frontend
    },
    complete: () => {
      // Nettoyer le localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.currentUserSubject.next(null);
      
      // Rediriger vers login
      this.router.navigate(['/auth/login']);
    }
  });
}

  /**
   * Vérifier si l'utilisateur est connecté
   */
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  /**
   * Récupérer le token
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Stocker le token
   */
  private setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  /**
   * Récupérer l'utilisateur courant
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Stocker l'utilisateur
   */
  private setUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  /**
   * Charger l'utilisateur depuis le localStorage
   */
  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUserSubject.next(user);
      } catch (e) {
        console.error('Erreur lors du chargement de l\'utilisateur', e);
      }
    }
  }

  /**
   * Récupérer les informations complètes de l'utilisateur depuis le backend
   */
  getUserInfo(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/utilisateurs/me`).pipe(
      tap(user => this.setUser(user))
    );
  }

  /**
   * Vérifier si l'utilisateur doit changer son mot de passe
   */
  doitChangerMotDePasse(): Observable<{ doitChanger: boolean; login: string }> {
    return this.http.get<{ doitChanger: boolean; login: string }>(
      `${this.apiUrl}/utilisateurs/doit-changer-password`
    );
  }

  /**
   * Changer le mot de passe
   */
  changePassword(request: any): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/utilisateurs/change-password`,
      request
    );
  }
}