export interface ProduitDTO {
  idProduit?: number;
  idVendeur: number;
  nom: string;
  description?: string;
  prix: number;
  idCategorie?: number;
  quantiteStock?: number;
  estActif?: boolean;
  images?: string;
  noteMoyenne?: number;
  nombreNotes?: number;
  creeLe?: string;
  modifieLe?: string;
}

