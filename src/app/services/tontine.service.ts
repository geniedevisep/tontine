import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResponseDTO } from '../models/response.dto';
import { TontineDTO, ParticipantTontineDTO, TourTontineDTO, InvitationDTO, TontineRapportDTO } from '../models/tontine.dto';
import { PaiementDTO } from '../models/paiement.dto';

@Injectable({
  providedIn: 'root'
})
export class TontineService {
  private apiUrl = `${environment.apiUrl}/tontines`;

  constructor(private http: HttpClient) {}

  creerTontine(dto: TontineDTO): Observable<ResponseDTO<TontineDTO>> {
    return this.http.post<ResponseDTO<TontineDTO>>(this.apiUrl, dto);
  }

  getAllTontines(): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(this.apiUrl);
  }

  getTontineById(id: number): Observable<ResponseDTO<TontineDTO>> {
    return this.http.get<ResponseDTO<TontineDTO>>(`${this.apiUrl}/${id}`);
  }

  getTontinesByAdmin(adminId: number): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(`${this.apiUrl}/admin/${adminId}`);
  }

  getTontinesPubliques(): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(`${this.apiUrl}/public`);
  }

  getTontinesProduitPubliques(): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(`${this.apiUrl}/public/produit`);
  }

  getTontinesProduitPubliquesParProduit(idProduit: number): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(`${this.apiUrl}/public/produit/${idProduit}`);
  }

  getTontinesParProduit(idProduit: number): Observable<ResponseDTO<TontineDTO[]>> {
    return this.http.get<ResponseDTO<TontineDTO[]>>(`${this.apiUrl}/produit/${idProduit}`);
  }

  participerTontine(tontineId: number, dto: ParticipantTontineDTO): Observable<ResponseDTO<ParticipantTontineDTO>> {
    return this.http.post<ResponseDTO<ParticipantTontineDTO>>(`${this.apiUrl}/${tontineId}/participer`, dto);
  }

  inviterParticipants(tontineId: number, invitationDTO: InvitationDTO): Observable<ResponseDTO<ParticipantTontineDTO[]>> {
    return this.http.post<ResponseDTO<ParticipantTontineDTO[]>>(`${this.apiUrl}/${tontineId}/inviter`, invitationDTO);
  }

  getParticipants(tontineId: number): Observable<ResponseDTO<ParticipantTontineDTO[]>> {
    return this.http.get<ResponseDTO<ParticipantTontineDTO[]>>(`${this.apiUrl}/${tontineId}/participants`);
  }

  enregistrerContribution(tontineId: number, paiementDTO: PaiementDTO): Observable<ResponseDTO<PaiementDTO>> {
    return this.http.post<ResponseDTO<PaiementDTO>>(`${this.apiUrl}/${tontineId}/contributions`, paiementDTO);
  }

  activerTontine(tontineId: number): Observable<ResponseDTO<TontineDTO>> {
    return this.http.put<ResponseDTO<TontineDTO>>(`${this.apiUrl}/${tontineId}/activer`, {});
  }

  planifierVersement(tontineId: number, dto: TourTontineDTO): Observable<ResponseDTO<TourTontineDTO>> {
    return this.http.post<ResponseDTO<TourTontineDTO>>(`${this.apiUrl}/${tontineId}/tours`, dto);
  }

  getTours(tontineId: number): Observable<ResponseDTO<TourTontineDTO[]>> {
    return this.http.get<ResponseDTO<TourTontineDTO[]>>(`${this.apiUrl}/${tontineId}/tours`);
  }

  effectuerTour(tourId: number): Observable<ResponseDTO<TourTontineDTO>> {
    return this.http.put<ResponseDTO<TourTontineDTO>>(`${this.apiUrl}/tours/${tourId}/effectuer`, {});
  }

  validerPaiement(paiementId: number): Observable<ResponseDTO<PaiementDTO>> {
    return this.http.put<ResponseDTO<PaiementDTO>>(`${this.apiUrl}/paiements/${paiementId}/valider`, {});
  }

  genererRapport(tontineId: number): Observable<ResponseDTO<TontineRapportDTO>> {
    return this.http.get<ResponseDTO<TontineRapportDTO>>(`${this.apiUrl}/${tontineId}/rapport`);
  }
}

