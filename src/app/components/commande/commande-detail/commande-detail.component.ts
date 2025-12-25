import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommandeService } from '../../../services/commande.service';
import { CommandeDTO, EcheancierPaiementDTO } from '../../../models/commande.dto';

@Component({
  selector: 'app-commande-detail',
  templateUrl: './commande-detail.component.html',
  styleUrls: ['./commande-detail.component.scss']
})
export class CommandeDetailComponent implements OnInit {
  commande: CommandeDTO | null = null;
  echeancier: EcheancierPaiementDTO[] = [];
  loading = true;
  currentUserId: number = 1;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private commandeService: CommandeService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCommande(parseInt(id));
    }
  }

  loadCommande(id: number): void {
    this.loading = true;
    this.commandeService.getById(id).subscribe({
      next: (response) => {
        this.commande = response.data;
        if (response.data.methodePaiement === 'installment') {
          this.loadEcheancier(id);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.loading = false;
      }
    });
  }

  loadEcheancier(id: number): void {
    this.commandeService.echeancier(id).subscribe({
      next: (response) => {
        this.echeancier = response.data;
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }

  changerStatut(statut: string): void {
    if (!this.commande) return;
    this.commandeService.changerStatut(this.commande.idCommande!, this.currentUserId, statut).subscribe({
      next: () => {
        this.loadCommande(this.commande!.idCommande!);
      },
      error: (err) => {
        alert('Erreur: ' + (err.error?.message || 'Erreur inconnue'));
      }
    });
  }
}

