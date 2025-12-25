import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TontineService } from '../../../services/tontine.service';
import { TontineDTO } from '../../../models/tontine.dto';

@Component({
  selector: 'app-tontine-list',
  templateUrl: './tontine-list.component.html',
  styleUrls: ['./tontine-list.component.scss']
})
export class TontineListComponent implements OnInit {
  tontines: TontineDTO[] = [];
  loading = true;
  currentUserId: number = 1; // À remplacer par le service d'authentification

  constructor(
    private tontineService: TontineService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadTontines();
  }

  loadTontines(): void {
    this.loading = true;
    this.tontineService.getAllTontines().subscribe({
      next: (response) => {
        this.tontines = response.data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des tontines:', err);
        this.loading = false;
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/tontines', id]);
  }

  creerTontine(): void {
    this.router.navigate(['/tontines/create']);
  }
}

