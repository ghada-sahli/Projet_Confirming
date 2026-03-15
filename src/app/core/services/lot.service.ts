// src/app/core/services/lot.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Lot, StatutLot } from '../models/lot.model';

@Injectable({
  providedIn: 'root'
})
export class LotService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  /**
   * Crée un nouveau lot (Client)
   * POST /api/lots
   */
  creerLot(): Observable<any> {
    return this.http.post(`${this.apiUrl}/lots`, {});
  }

  /**
   * Récupère un lot par son numéro
   * GET /api/lots/{numeroLot}
   */
  getLotByNumero(numeroLot: string): Observable<Lot> {
    return this.http.get<Lot>(`${this.apiUrl}/lots/${numeroLot}`);
  }

  /**
   * Récupère tous les lots du client connecté
   * GET /api/lots/mes-lots
   */
  getMesLots(): Observable<Lot[]> {
    return this.http.get<Lot[]>(`${this.apiUrl}/lots/mes-lots`);
  }

  /**
   * Récupère tous les lots en attente de validation (Agent)
   * GET /api/lots/en-attente
   */
  getLotsEnAttente(): Observable<Lot[]> {
    return this.http.get<Lot[]>(`${this.apiUrl}/lots/en-attente`);
  }

  /**
   * Récupère tous les lots par statut (Agent)
   * GET /api/lots/statut/{statut}
   */
  getLotsByStatut(statut: StatutLot): Observable<Lot[]> {
    return this.http.get<Lot[]>(`${this.apiUrl}/lots/statut/${statut}`);
  }

  /**
   * Valide un lot (Agent)
   * PUT /api/lots/{numeroLot}/valider
   */
  validerLot(numeroLot: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/lots/${numeroLot}/valider`, {});
  }

  /**
   * Rejette un lot (Agent)
   * PUT /api/lots/{numeroLot}/rejeter
   */
  rejeterLot(numeroLot: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/lots/${numeroLot}/rejeter`, {});
  }

  /**
   * Lance le financement d'un lot (Agent)
   * PUT /api/lots/{numeroLot}/financer
   */
  lancerFinancement(numeroLot: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/lots/${numeroLot}/financer`, {});
  }

  /**
   * Supprime un lot (Client)
   * DELETE /api/lots/{numeroLot}
   */
  supprimerLot(numeroLot: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/lots/${numeroLot}`);
  }

  /**
   * Recalcule les totaux d'un lot
   * PUT /api/lots/{numeroLot}/recalculer
   */
  recalculerTotaux(numeroLot: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/lots/${numeroLot}/recalculer`, {});
  }
}