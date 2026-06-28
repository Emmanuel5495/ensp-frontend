import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { PreinscriptionResponse, TraiterDossierRequest } from '../models/preinscription.model';

@Injectable({
  providedIn: 'root'
})
export class PreinscriptionService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  soumettre(formData: FormData): Observable<ApiResponse<PreinscriptionResponse>> {
    return this.http.post<ApiResponse<PreinscriptionResponse>>(
      `${this.apiUrl}/etudiant/preinscriptions`, formData
    );
  }

  getMesPreinscriptions(): Observable<ApiResponse<PreinscriptionResponse[]>> {
    return this.http.get<ApiResponse<PreinscriptionResponse[]>>(
      `${this.apiUrl}/etudiant/preinscriptions`
    );
  }

  getDossiersEnAttente(): Observable<ApiResponse<PreinscriptionResponse[]>> {
    return this.http.get<ApiResponse<PreinscriptionResponse[]>>(
      `${this.apiUrl}/service-pedagogique/preinscriptions/en-attente`
    );
  }

  getTousDossiers(): Observable<ApiResponse<PreinscriptionResponse[]>> {
    return this.http.get<ApiResponse<PreinscriptionResponse[]>>(
      `${this.apiUrl}/service-pedagogique/preinscriptions`
    );
  }

  getDossierById(id: number): Observable<ApiResponse<PreinscriptionResponse>> {
    return this.http.get<ApiResponse<PreinscriptionResponse>>(
      `${this.apiUrl}/service-pedagogique/preinscriptions/${id}`
    );
  }

  traiterDossier(id: number, request: TraiterDossierRequest):
      Observable<ApiResponse<PreinscriptionResponse>> {
    return this.http.put<ApiResponse<PreinscriptionResponse>>(
      `${this.apiUrl}/service-pedagogique/preinscriptions/${id}/traiter`, request
    );
  }
}
