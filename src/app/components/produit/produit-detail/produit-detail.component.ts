import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';
import { AvisService } from '../../../services/avis.service';
import { TontineService } from '../../../services/tontine.service';
import { ProduitDTO } from '../../../models/produit.dto';
import { AvisDTO } from '../../../models/avis.dto';
import { TontineDTO } from '../../../models/tontine.dto';

@Component({
  selector: 'app-produit-detail',
  templateUrl: './produit-detail.component.html',
  styleUrls: ['./produit-detail.component.scss']
})
export class ProduitDetailComponent implements OnInit {
  produit: ProduitDTO | null = null;
  avis: AvisDTO[] = [];
  tontines: TontineDTO[] = [];
  loading = true;
  currentUserId: number = 1;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private produitService: ProduitService,
    private avisService: AvisService,
    private tontineService: TontineService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduit(parseInt(id));
    }
  }

  loadProduit(id: number): void {
    this.loading = true;
    this.produitService.getById(id).subscribe({
      next: (response) => {
        this.produit = response.data;
        this.loadAvis(id);
        this.loadTontines(id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement du produit:', err);
        this.loading = false;
      }
    });
  }

  loadAvis(id: number): void {
    this.avisService.listerParProduit(id).subscribe({
      next: (response) => {
        this.avis = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des avis:', err);
      }
    });
  }

  loadTontines(id: number): void {
    this.tontineService.getTontinesProduitPubliquesParProduit(id).subscribe({
      next: (response) => {
        this.tontines = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des tontines:', err);
      }
    });
  }

  commander(): void {
    if (this.produit) {
      this.router.navigate(['/commandes/create'], { queryParams: { produitId: this.produit.idProduit } });
    }
  }
}

