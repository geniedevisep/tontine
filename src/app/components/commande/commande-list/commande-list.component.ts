import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommandeService } from '../../../services/commande.service';
import { CommandeDTO } from '../../../models/commande.dto';

@Component({
  selector: 'app-commande-list',
  templateUrl: './commande-list.component.html',
  styleUrls: ['./commande-list.component.scss']
})
export class CommandeListComponent implements OnInit {
  commandes: CommandeDTO[] = [];
  loading = true;
  currentUserId: number = 1;
  filter: 'all' | 'acheteur' | 'vendeur' = 'all';

  constructor(
    private commandeService: CommandeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCommandes();
  }

  loadCommandes(): void {
    this.loading = true;
    if (this.filter === 'acheteur') {
      this.commandeService.commandesAcheteur(this.currentUserId).subscribe({
        next: (response) => {
          this.commandes = response.data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur:', err);
          this.loading = false;
        }
      });
    } else if (this.filter === 'vendeur') {
      this.commandeService.commandesVendeur(this.currentUserId).subscribe({
        next: (response) => {
          this.commandes = response.data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur:', err);
          this.loading = false;
        }
      });
    }
  }

  voirDetail(id: number): void {
    this.router.navigate(['/commandes', id]);
  }

  creerCommande(): void {
    this.router.navigate(['/commandes/create']);
  }
}

