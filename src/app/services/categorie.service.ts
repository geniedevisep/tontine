import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResponseDTO } from '../models/response.dto';
import { CategorieDTO } from '../models/categorie.dto';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  creer(dto: CategorieDTO): Observable<ResponseDTO<CategorieDTO>> {
    return this.http.post<ResponseDTO<CategorieDTO>>(this.apiUrl, dto);
  }

  listerToutes(): Observable<ResponseDTO<CategorieDTO[]>> {
    return this.http.get<ResponseDTO<CategorieDTO[]>>(this.apiUrl);
  }

  listerActives(): Observable<ResponseDTO<CategorieDTO[]>> {
    return this.http.get<ResponseDTO<CategorieDTO[]>>(`${this.apiUrl}/actives`);
  }

  getById(id: number): Observable<ResponseDTO<CategorieDTO>> {
    return this.http.get<ResponseDTO<CategorieDTO>>(`${this.apiUrl}/${id}`);
  }

  modifier(id: number, dto: CategorieDTO): Observable<ResponseDTO<CategorieDTO>> {
    return this.http.put<ResponseDTO<CategorieDTO>>(`${this.apiUrl}/${id}`, dto);
  }

  activer(id: number, actif: boolean): Observable<ResponseDTO<any>> {
    const params = new URLSearchParams();
    params.set('actif', actif.toString());
    return this.http.put<ResponseDTO<any>>(`${this.apiUrl}/${id}/activer?actif=${actif}`, {});
  }
}

