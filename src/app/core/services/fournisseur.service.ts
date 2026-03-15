// src/app/core/services/fournisseur.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Fournisseur, CreateFournisseurRequest, Client } from '../models/fournisseur.model';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  /**
   * Récupérer MES fournisseurs (Client)
   */
  getMesFournisseurs(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(`${this.apiUrl}/fournisseurs/mes-fournisseurs`);
  }

  /**
   * Récupérer TOUS les fournisseurs (Admin/Agent)
   */
  getAllFournisseurs(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(`${this.apiUrl}/fournisseurs`);
  }

  /**
   * Récupérer les fournisseurs d'un client (Admin/Agent)
   */
  getFournisseursByClient(clientId: number): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(`${this.apiUrl}/fournisseurs/client/${clientId}`);
  }

  /**
   * Récupérer un fournisseur par ID
   */
  getFournisseurById(id: number): Observable<Fournisseur> {
    return this.http.get<Fournisseur>(`${this.apiUrl}/fournisseurs/${id}`);
  }

  /**
   * ✅ NOUVEAU : Récupérer les clients associés à un fournisseur (Admin/Agent)
   */
  getClientsByFournisseur(fournisseurId: number): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/fournisseurs/${fournisseurId}/clients`);
  }

  /**
   * Créer un fournisseur
   */
  createFournisseur(request: CreateFournisseurRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/fournisseurs`, request);
  }

  /**
   * Modifier un fournisseur
   */
  updateFournisseur(id: number, request: CreateFournisseurRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}/fournisseurs/${id}`, request);
  }

  /**
   * Associer un fournisseur existant
   */
  associerFournisseur(fournisseurId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/fournisseurs/${fournisseurId}/associer`, {});
  }

  /**
   * Retirer un fournisseur
   */
  dissocierFournisseur(fournisseurId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/fournisseurs/${fournisseurId}/dissocier`);
  }
}