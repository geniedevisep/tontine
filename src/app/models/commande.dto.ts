export interface CommandeDTO {
  idCommande?: number;
  idAcheteur: number;
  idVendeur: number;
  montantTotal: number;
  statut?: string;
  methodePaiement?: string;
  adresseLivraison?: string;
  notes?: string;
  creeLe?: string;
  modifieLe?: string;
  lignes?: LigneCommandeDTO[];
}

export interface CommandeCreationDTO {
  idAcheteur: number;
  lignes: LigneCommandeDTO[];
  methodePaiement: string;
  idTontine?: number;
  adresseLivraison?: string;
  notes?: string;
  nombreEcheances?: number;
  premiereEcheance?: string;
}

export interface LigneCommandeDTO {
  idLigne?: number;
  idCommande?: number;
  idProduit: number;
  quantite: number;
  prixUnitaire?: number;
  prixTotal?: number;
}

export interface EcheancierPaiementDTO {
  idEcheance?: number;
  idCommande: number;
  numeroEcheance: number;
  montant: number;
  dateEcheance: string;
  statut?: string;
  payeLe?: string;
  idPaiement?: number;
}

