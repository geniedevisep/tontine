export interface PaiementDTO {
  idPaiement?: number;
  idUtilisateur: number;
  idCommande?: number;
  idTontine?: number;
  montant: number;
  typePaiement?: string;
  statut?: string;
  methode: string;
  transactionExterneId?: string;
  creeLe?: string;
  traiteLe?: string;
  remarques?: string;
}

