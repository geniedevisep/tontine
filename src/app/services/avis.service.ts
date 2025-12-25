import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResponseDTO } from '../models/response.dto';
import { AvisDTO } from '../models/avis.dto';

@Injectable({
  providedIn: 'root'
})
export class AvisService {
  private apiUrl = `${environment.apiUrl}/avis`;

  constructor(private http: HttpClient) {}

  creer(dto: AvisDTO): Observable<ResponseDTO<AvisDTO>> {
    return this.http.post<ResponseDTO<AvisDTO>>(this.apiUrl, dto);
  }

  listerParProduit(idProduit: number): Observable<ResponseDTO<AvisDTO[]>> {
    return this.http.get<ResponseDTO<AvisDTO[]>>(`${this.apiUrl}/produit/${idProduit}`);
  }
}

