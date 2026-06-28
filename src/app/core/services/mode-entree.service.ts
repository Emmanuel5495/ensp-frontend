import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { ModeEntreeResponse } from '../models/mode-entree.model';

@Injectable({
  providedIn: 'root'
})
export class ModeEntreeService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<ModeEntreeResponse[]>> {
    return this.http.get<ApiResponse<ModeEntreeResponse[]>>(
      `${this.apiUrl}/modes-entree`
    );
  }
}
