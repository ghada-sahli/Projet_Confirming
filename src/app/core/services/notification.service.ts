import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Notification {
    id: number;
    titre: string;
    message: string;
    type: 'SUCCES' | 'ERREUR' | 'INFO' | 'AVERTISSEMENT';
    lue: boolean;
    referenceObjet?: string;
    typeObjet?: string;
    dateCreation: string;
}

@Injectable({
    providedIn: 'root'
})
export class NotificationAngularService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    getNotifications(): Observable<Notification[]> {
        return this.http.get<Notification[]>(`${this.apiUrl}/notifications`);
    }

    getNonLues(): Observable<Notification[]> {
        return this.http.get<Notification[]>(`${this.apiUrl}/notifications/non-lues`);
    }

    compterNonLues(): Observable<{ nonLues: number }> {
        return this.http.get<{ nonLues: number }>(`${this.apiUrl}/notifications/count`);
    }

    marquerCommeLue(id: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/notifications/${id}/lire`, {});
    }

    marquerToutesCommeLues(): Observable<any> {
        return this.http.put(`${this.apiUrl}/notifications/lire-toutes`, {});
    }
}