import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Facture } from '../models/facture.model';

@Injectable({
    providedIn: 'root'
})
export class FactureService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    /**
     * ✅ CORRIGÉ : Upload un fichier Excel complet
     * Le backend gère tout : extraction, validation, création lot+factures
     * POST /api/factures/upload
     */
    uploadFichierExcel(fichier: File): Observable<any> {
        const formData = new FormData();
        formData.append('fichier', fichier);
        return this.http.post(`${this.apiUrl}/factures/upload`, formData);
    }

    /**
     * Récupère une facture par son numéro
     * GET /api/factures/{numeroFacture}
     */
    getFactureByNumero(numeroFacture: string): Observable<Facture> {
        return this.http.get<Facture>(`${this.apiUrl}/factures/${numeroFacture}`);
    }

    /**
     * Récupère toutes les factures d'un lot
     * GET /api/factures/lot/{numeroLot}
     */
    getFacturesByLot(numeroLot: string): Observable<Facture[]> {
        return this.http.get<Facture[]>(`${this.apiUrl}/factures/lot/${numeroLot}`);
    }

    /**
     * Récupère toutes les factures du client connecté
     * GET /api/factures/mes-factures
     */
    getMesFactures(): Observable<Facture[]> {
        return this.http.get<Facture[]>(`${this.apiUrl}/factures/mes-factures`);
    }

    /**
     * Récupère toutes les factures du fournisseur connecté
     * GET /api/factures/fournisseur/mes-factures
     */
    getMesFacturesFournisseur(): Observable<Facture[]> {
        return this.http.get<Facture[]>(`${this.apiUrl}/factures/fournisseur/mes-factures`);
    }

    /**
     * Valide une facture (Agent)
     * PUT /api/factures/{numeroFacture}/valider
     */
    validerFacture(numeroFacture: string): Observable<any> {
        return this.http.put(`${this.apiUrl}/factures/${numeroFacture}/valider`, {});
    }

    /**
     * Rejette une facture (Agent)
     * PUT /api/factures/{numeroFacture}/rejeter
     */
    rejeterFacture(numeroFacture: string, motifRejet: string, anomalie?: string): Observable<any> {
        return this.http.put(`${this.apiUrl}/factures/${numeroFacture}/rejeter`, {
            motifRejet,
            anomalie
        });
    }

    /**
     * ✅ NOUVEAU : Correction RIB d'une facture rejetée (DO)
     * PUT /api/factures/{numeroFacture}/corriger
     */
    corrigerFacture(numeroFacture: string, correction: {
        codeBanque?: string;
        codeGuichet?: string;
        numeroCompte?: string;
        cleRib?: string;
    }): Observable<any> {
        return this.http.put(
            `${this.apiUrl}/factures/${numeroFacture}/corriger`,
            correction
        );
    }

    /**
     * Supprime une facture (Client)
     * DELETE /api/factures/{numeroFacture}
     */
    supprimerFacture(numeroFacture: string): Observable<any> {
        return this.http.delete(`${this.apiUrl}/factures/${numeroFacture}`);
    }
}