export interface TontineDTO {
  idTontine?: number;
  idAdmin: number;
  nom: string;
  description?: string;
  montantTotal: number;
  contributionIndividuelle: number;
  frequence: string;
  dureeMois: number;
  typeTontine?: string;
  idProduit?: number;
  nombreParticipantsMax?: number;
  statut?: string;
  dateDebut?: string;
  dateFin?: string;
  estPublique?: boolean;
  creeLe?: string;
}

export interface ParticipantTontineDTO {
  idParticipant?: number;
  idTontine: number;
  idUtilisateur: number;
  role?: string;
  dateAdhesion?: string;
  estActif?: boolean;
  ordrePosition?: number;
  totalContribue?: number;
  totalRecu?: number;
}

export interface TourTontineDTO {
  idTour?: number;
  idTontine: number;
  idBeneficiaire: number;
  numeroTour?: number;
  montant: number;
  datePrevue: string;
  statut?: string;
  effectueLe?: string;
}

export interface InvitationDTO {
  idUtilisateurs: number[];
}

export interface TontineRapportDTO {
  idTontine: number;
  nom: string;
  statut: string;
  nombreParticipants: number;
  totalContributions: number;
  nombreTours: number;
  toursEffectues: number;
}

