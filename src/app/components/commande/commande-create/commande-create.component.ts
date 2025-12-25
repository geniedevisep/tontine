import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommandeService } from '../../../services/commande.service';
import { ProduitService } from '../../../services/produit.service';
import { ProduitDTO } from '../../../models/produit.dto';
import { LigneCommandeDTO } from '../../../models/commande.dto';

@Component({
  selector: 'app-commande-create',
  templateUrl: './commande-create.component.html',
  styleUrls: ['./commande-create.component.scss']
})
export class CommandeCreateComponent implements OnInit {
  commandeForm: FormGroup;
  produits: ProduitDTO[] = [];
  lignes: Array<{ produit: ProduitDTO; quantite: number }> = [];
  loading = false;
  currentUserId: number = 1;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private commandeService: CommandeService,
    private produitService: ProduitService
  ) {
    this.commandeForm = this.fb.group({
      methodePaiement: ['CASH', Validators.required],
      idTontine: [null],
      adresseLivraison: [''],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.loadProduits();
    const produitId = this.route.snapshot.queryParams['produitId'];
    if (produitId) {
      this.produitService.getById(parseInt(produitId)).subscribe({
        next: (response) => {
          this.ajouterProduit(response.data);
        }
      });
    }
  }

  loadProduits(): void {
    this.produitService.listerActifs().subscribe({
      next: (response) => {
        this.produits = response.data;
      }
    });
  }

  ajouterProduit(produit: ProduitDTO): void {
    const existing = this.lignes.find(l => l.produit.idProduit === produit.idProduit);
    if (existing) {
      existing.quantite++;
    } else {
      this.lignes.push({ produit, quantite: 1 });
    }
  }

  retirerProduit(index: number): void {
    this.lignes.splice(index, 1);
  }

  diminuerQuantite(index: number): void {
    if (this.lignes[index] && this.lignes[index].quantite > 1) {
      this.lignes[index].quantite--;
    }
  }

  augmenterQuantite(index: number): void {
    if (this.lignes[index]) {
      this.lignes[index].quantite++;
    }
  }

  calculerTotal(): number {
    return this.lignes.reduce((total, ligne) => {
      return total + (ligne.produit.prix * ligne.quantite);
    }, 0);
  }

  onSubmit(): void {
    if (this.commandeForm.valid && this.lignes.length > 0) {
      this.loading = true;
      const formValue = this.commandeForm.value;
      const lignesDTO: LigneCommandeDTO[] = this.lignes.map(l => ({
        idProduit: l.produit.idProduit!,
        quantite: l.quantite
      }));

      const commandeData = {
        idAcheteur: this.currentUserId,
        lignes: lignesDTO,
        methodePaiement: formValue.methodePaiement,
        idTontine: formValue.idTontine || null,
        adresseLivraison: formValue.adresseLivraison,
        notes: formValue.notes
      };

      this.commandeService.creer(commandeData).subscribe({
        next: (response) => {
          this.router.navigate(['/commandes', response.data.idCommande]);
        },
        error: (err) => {
          alert('Erreur: ' + (err.error?.message || 'Erreur inconnue'));
          this.loading = false;
        }
      });
    }
  }
}

