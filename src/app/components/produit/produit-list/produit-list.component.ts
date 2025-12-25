import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';
import { CategorieService } from '../../../services/categorie.service';
import { ProduitDTO } from '../../../models/produit.dto';
import { CategorieDTO } from '../../../models/categorie.dto';

@Component({
  selector: 'app-produit-list',
  templateUrl: './produit-list.component.html',
  styleUrls: ['./produit-list.component.scss']
})
export class ProduitListComponent implements OnInit {
  produits: ProduitDTO[] = [];
  categories: CategorieDTO[] = [];
  loading = true;
  searchQuery = '';
  selectedCategory: number | null = null;

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProduits();
    this.loadCategories();
  }

  loadProduits(): void {
    this.loading = true;
    this.produitService.listerActifs().subscribe({
      next: (response) => {
        this.produits = response.data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
        this.loading = false;
      }
    });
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

  rechercher(): void {
    this.loading = true;
    this.produitService.rechercher(
      this.searchQuery || undefined,
      undefined,
      this.selectedCategory || undefined
    ).subscribe({
      next: (response) => {
        this.produits = response.data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la recherche:', err);
        this.loading = false;
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/produits', id]);
  }

  creerProduit(): void {
    this.router.navigate(['/produits/create']);
  }
}

