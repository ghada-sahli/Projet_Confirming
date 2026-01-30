import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GroupeService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/groupes`;

  getAllGroupes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // ← NOUVELLE MÉTHODE
  getAllGroupesWithUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/with-users`);
  }

  createGroupe(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateGroupe(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  toggleActivation(id: number, actif: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/toggle`, { actif });
  }

  // ← NOUVELLES MÉTHODES
  getUsersByGroupe(groupeId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${groupeId}/users`);
  }

  addUsersToGroupe(groupeId: number, userIds: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${groupeId}/users`, { userIds });
  }

  removeUserFromGroupe(groupeId: number, userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${groupeId}/users/${userId}`);
  }
}