import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LotFactures } from '../models/lot-factures.model';

@Injectable({ providedIn: 'root' })
export class LotFacturesService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/lots`;

  // Injecter un nouveau lot (upload fichiers)
  injecterLot(files: File[]): Observable<LotFactures> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    return this.http.post<LotFactures>(`${this.apiUrl}/injecter`, formData);
  }

  // Récupérer tous les lots accessibles
  getAllLots(): Observable<LotFactures[]> {
    return this.http.get<LotFactures[]>(this.apiUrl);
  }

  // Récupérer un lot par ID
  getLotById(id: number): Observable<LotFactures> {
    return this.http.get<LotFactures>(`${this.apiUrl}/${id}`);
  }

  // Supprimer un lot
  supprimerLot(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}