import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TontineService } from '../../../services/tontine.service';
import { TontineDTO, ParticipantTontineDTO, TourTontineDTO, TontineRapportDTO } from '../../../models/tontine.dto';
import { PaiementDTO } from '../../../models/paiement.dto';

@Component({
  selector: 'app-tontine-detail',
  templateUrl: './tontine-detail.component.html',
  styleUrls: ['./tontine-detail.component.scss']
})
export class TontineDetailComponent implements OnInit {
  tontine: TontineDTO | null = null;
  participants: ParticipantTontineDTO[] = [];
  tours: TourTontineDTO[] = [];
  rapport: TontineRapportDTO | null = null;
  loading = true;
  currentUserId: number = 1;
  showContributionForm = false;
  contributionForm = {
    montant: 0,
    methode: 'ESPECES'
  };

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private tontineService: TontineService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTontine(parseInt(id));
    }
  }

  loadTontine(id: number): void {
    this.loading = true;
    this.tontineService.getTontineById(id).subscribe({
      next: (response) => {
        this.tontine = response.data;
        this.loadParticipants(id);
        this.loadTours(id);
        this.loadRapport(id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la tontine:', err);
        this.loading = false;
      }
    });
  }

  loadParticipants(id: number): void {
    this.tontineService.getParticipants(id).subscribe({
      next: (response) => {
        this.participants = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des participants:', err);
      }
    });
  }

  loadTours(id: number): void {
    this.tontineService.getTours(id).subscribe({
      next: (response) => {
        this.tours = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des tours:', err);
      }
    });
  }

  loadRapport(id: number): void {
    this.tontineService.genererRapport(id).subscribe({
      next: (response) => {
        this.rapport = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement du rapport:', err);
      }
    });
  }

  participer(): void {
    if (!this.tontine) return;
    const dto = {
      idTontine: this.tontine.idTontine!,
      idUtilisateur: this.currentUserId
    };
    this.tontineService.participerTontine(this.tontine.idTontine!, dto).subscribe({
      next: () => {
        this.loadParticipants(this.tontine!.idTontine!);
        alert('Participation réussie!');
      },
      error: (err) => {
        alert('Erreur lors de la participation: ' + (err.error?.message || 'Erreur inconnue'));
      }
    });
  }

  enregistrerContribution(): void {
    if (!this.tontine || !this.contributionForm.montant) return;
    const paiementDTO: PaiementDTO = {
      idUtilisateur: this.currentUserId,
      idTontine: this.tontine.idTontine!,
      montant: this.contributionForm.montant,
      methode: this.contributionForm.methode
    };
    this.tontineService.enregistrerContribution(this.tontine.idTontine!, paiementDTO).subscribe({
      next: () => {
        alert('Contribution enregistrée avec succès!');
        this.showContributionForm = false;
        this.contributionForm = { montant: 0, methode: 'ESPECES' };
        this.loadRapport(this.tontine!.idTontine!);
      },
      error: (err) => {
        alert('Erreur: ' + (err.error?.message || 'Erreur inconnue'));
      }
    });
  }

  activerTontine(): void {
    if (!this.tontine) return;
    this.tontineService.activerTontine(this.tontine.idTontine!).subscribe({
      next: () => {
        this.loadTontine(this.tontine!.idTontine!);
        alert('Tontine activée avec succès!');
      },
      error: (err) => {
        alert('Erreur: ' + (err.error?.message || 'Erreur inconnue'));
      }
    });
  }
}

