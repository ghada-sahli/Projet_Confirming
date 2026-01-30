import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';
import { CreateUtilisateurRequest } from '../models/utilisateur-request.model';

@Injectable({ providedIn: 'root' })
export class UtilisateurService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/utilisateurs`;

  getAllUtilisateurs(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUtilisateur(id: number | string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUtilisateur(payload: CreateUtilisateurRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, payload);
  }

  updateUtilisateur(id: number | string, payload: Partial<CreateUtilisateurRequest>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, payload);
  }

  bloquerUtilisateur(id: number | string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}/bloquer`, {});  // ← CORRECTION : PUT
  }

  debloquerUtilisateur(id: number | string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}/debloquer`, {});  // ← CORRECTION : PUT
  }

  resetPassword(login: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/reset-password`, { login });
  }
}