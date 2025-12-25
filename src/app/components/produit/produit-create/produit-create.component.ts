import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';
import { CategorieService } from '../../../services/categorie.service';
import { CategorieDTO } from '../../../models/categorie.dto';

@Component({
  selector: 'app-produit-create',
  templateUrl: './produit-create.component.html',
  styleUrls: ['./produit-create.component.scss']
})
export class ProduitCreateComponent implements OnInit {
  produitForm: FormGroup;
  categories: CategorieDTO[] = [];
  loading = false;
  currentUserId: number = 1; // À remplacer par le service d'authentification

  constructor(
    private fb: FormBuilder,
    private produitService: ProduitService,
    private categorieService: CategorieService,
    public router: Router
  ) {
    this.produitForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      prix: ['', [Validators.required, Validators.min(1)]],
      idCategorie: [null],
      quantiteStock: ['', [Validators.required, Validators.min(0)]],
      images: ['']
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categorieService.listerActives().subscribe({
      next: (response) => {
        this.categories = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.produitForm.valid) {
      this.loading = true;
      const formValue = this.produitForm.value;
      const produitData: any = {
        idVendeur: this.currentUserId,
        nom: formValue.nom.trim(),
        prix: parseFloat(formValue.prix),
        quantiteStock: parseInt(formValue.quantiteStock),
        estActif: true
      };

      // Ajouter description seulement si elle n'est pas vide
      if (formValue.description && formValue.description.trim() !== '') {
        produitData.description = formValue.description.trim();
      }

      // Ajouter idCategorie seulement si une valeur est sélectionnée
      if (formValue.idCategorie && formValue.idCategorie !== '' && formValue.idCategorie !== null) {
        produitData.idCategorie = parseInt(formValue.idCategorie);
      }

      // Ajouter images seulement si une valeur est fournie
      if (formValue.images && formValue.images.trim() !== '') {
        produitData.images = formValue.images.trim();
      }

      this.produitService.creer(produitData).subscribe({
        next: (response) => {
          this.router.navigate(['/produits', response.data.idProduit]);
        },
        error: (err) => {
          console.error('Erreur lors de la création du produit:', err);
          const errorMessage = err.error?.message || 'Erreur lors de la création du produit';
          alert(errorMessage);
          this.loading = false;
        }
      });
    }
  }
}

