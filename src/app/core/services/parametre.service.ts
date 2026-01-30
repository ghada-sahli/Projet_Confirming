import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Parametre } from '../models/parametre.model';

@Injectable({
  providedIn: 'root'
})
export class ParametreService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/parametres`;

  getAllParametres(): Observable<Parametre[]> {
    return this.http.get<Parametre[]>(this.apiUrl);
  }

  getParametre(code: string): Observable<Parametre> {
    return this.http.get<Parametre>(`${this.apiUrl}/${code}`);
  }

  updateParametre(code: string, valeur: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${code}`, { valeur });
  }
}