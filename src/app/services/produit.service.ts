import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResponseDTO } from '../models/response.dto';
import { ProduitDTO } from '../models/produit.dto';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = `${environment.apiUrl}/produits`;

  constructor(private http: HttpClient) {}

  creer(dto: ProduitDTO): Observable<ResponseDTO<ProduitDTO>> {
    return this.http.post<ResponseDTO<ProduitDTO>>(this.apiUrl, dto);
  }

  getById(id: number): Observable<ResponseDTO<ProduitDTO>> {
    return this.http.get<ResponseDTO<ProduitDTO>>(`${this.apiUrl}/${id}`);
  }

  listerActifs(): Observable<ResponseDTO<ProduitDTO[]>> {
    return this.http.get<ResponseDTO<ProduitDTO[]>>(this.apiUrl);
  }

  listerParVendeur(idVendeur: number, actifsOnly: boolean = true): Observable<ResponseDTO<ProduitDTO[]>> {
    const params = new HttpParams().set('actifsOnly', actifsOnly.toString());
    return this.http.get<ResponseDTO<ProduitDTO[]>>(`${this.apiUrl}/vendeur/${idVendeur}`, { params });
  }

  rechercher(
    q?: string,
    sellerId?: number,
    categoryId?: number,
    minPrice?: number,
    maxPrice?: number,
    inStock?: boolean
  ): Observable<ResponseDTO<ProduitDTO[]>> {
    let params = new HttpParams();
    if (q) params = params.set('q', q);
    if (sellerId) params = params.set('sellerId', sellerId.toString());
    if (categoryId) params = params.set('categoryId', categoryId.toString());
    if (minPrice) params = params.set('minPrice', minPrice.toString());
    if (maxPrice) params = params.set('maxPrice', maxPrice.toString());
    if (inStock !== undefined) params = params.set('inStock', inStock.toString());

    return this.http.get<ResponseDTO<ProduitDTO[]>>(`${this.apiUrl}/search`, { params });
  }

  modifier(id: number, dto: ProduitDTO): Observable<ResponseDTO<ProduitDTO>> {
    return this.http.put<ResponseDTO<ProduitDTO>>(`${this.apiUrl}/${id}`, dto);
  }

  ajusterStock(id: number, idVendeur: number, delta: number): Observable<ResponseDTO<ProduitDTO>> {
    const params = new HttpParams()
      .set('idVendeur', idVendeur.toString())
      .set('delta', delta.toString());
    return this.http.put<ResponseDTO<ProduitDTO>>(`${this.apiUrl}/${id}/stock`, {}, { params });
  }

  activer(id: number, idVendeur: number, actif: boolean): Observable<ResponseDTO<any>> {
    const params = new HttpParams()
      .set('idVendeur', idVendeur.toString())
      .set('actif', actif.toString());
    return this.http.put<ResponseDTO<any>>(`${this.apiUrl}/${id}/activer`, {}, { params });
  }
}

