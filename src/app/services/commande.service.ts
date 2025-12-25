import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResponseDTO } from '../models/response.dto';
import { CommandeDTO, CommandeCreationDTO, EcheancierPaiementDTO } from '../models/commande.dto';
import { PaiementDTO } from '../models/paiement.dto';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private apiUrl = `${environment.apiUrl}/commandes`;

  constructor(private http: HttpClient) {}

  creer(dto: CommandeCreationDTO): Observable<ResponseDTO<CommandeDTO>> {
    return this.http.post<ResponseDTO<CommandeDTO>>(this.apiUrl, dto);
  }

  getById(idCommande: number): Observable<ResponseDTO<CommandeDTO>> {
    return this.http.get<ResponseDTO<CommandeDTO>>(`${this.apiUrl}/${idCommande}`);
  }

  commandesAcheteur(idAcheteur: number): Observable<ResponseDTO<CommandeDTO[]>> {
    return this.http.get<ResponseDTO<CommandeDTO[]>>(`${this.apiUrl}/acheteur/${idAcheteur}`);
  }

  commandesVendeur(idVendeur: number): Observable<ResponseDTO<CommandeDTO[]>> {
    return this.http.get<ResponseDTO<CommandeDTO[]>>(`${this.apiUrl}/vendeur/${idVendeur}`);
  }

  changerStatut(idCommande: number, idActeur: number, statut: string): Observable<ResponseDTO<CommandeDTO>> {
    const params = new HttpParams()
      .set('idActeur', idActeur.toString())
      .set('statut', statut);
    return this.http.put<ResponseDTO<CommandeDTO>>(`${this.apiUrl}/${idCommande}/statut`, {}, { params });
  }

  enregistrerPaiement(idCommande: number, paiementDTO: PaiementDTO): Observable<ResponseDTO<PaiementDTO>> {
    return this.http.post<ResponseDTO<PaiementDTO>>(`${this.apiUrl}/${idCommande}/paiements`, paiementDTO);
  }

  validerPaiementCommande(paiementId: number): Observable<ResponseDTO<PaiementDTO>> {
    return this.http.put<ResponseDTO<PaiementDTO>>(`${this.apiUrl}/paiements/${paiementId}/valider`, {});
  }

  echeancier(idCommande: number): Observable<ResponseDTO<EcheancierPaiementDTO[]>> {
    return this.http.get<ResponseDTO<EcheancierPaiementDTO[]>>(`${this.apiUrl}/${idCommande}/echeancier`);
  }
}

