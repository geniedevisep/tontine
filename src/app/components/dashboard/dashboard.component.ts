import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TontineService } from '../../services/tontine.service';
import { ProduitService } from '../../services/produit.service';
import { TontineDTO } from '../../models/tontine.dto';
import { ProduitDTO } from '../../models/produit.dto';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  tontinesPubliques: TontineDTO[] = [];
  produitsRecents: ProduitDTO[] = [];
  loading = true;

  constructor(
    private tontineService: TontineService,
    private produitService: ProduitService,
    public router: Router
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    this.tontineService.getTontinesPubliques().subscribe({
      next: (response) => {
        this.tontinesPubliques = response.data.slice(0, 6);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des tontines:', err);
        this.loading = false;
      }
    });

    this.produitService.listerActifs().subscribe({
      next: (response) => {
        this.produitsRecents = response.data.slice(0, 6);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
      }
    });
  }

  voirTontine(id: number): void {
    this.router.navigate(['/tontines', id]);
  }

  voirProduit(id: number): void {
    this.router.navigate(['/produits', id]);
  }
}

