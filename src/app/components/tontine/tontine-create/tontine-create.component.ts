import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TontineService } from '../../../services/tontine.service';
import { ProduitService } from '../../../services/produit.service';
import { ProduitDTO } from '../../../models/produit.dto';

@Component({
  selector: 'app-tontine-create',
  templateUrl: './tontine-create.component.html',
  styleUrls: ['./tontine-create.component.scss']
})
export class TontineCreateComponent implements OnInit {
  tontineForm: FormGroup;
  produits: ProduitDTO[] = [];
  loading = false;
  currentUserId: number = 1; // À remplacer par le service d'authentification

  constructor(
    private fb: FormBuilder,
    private tontineService: TontineService,
    private produitService: ProduitService,
    public router: Router
  ) {
    this.tontineForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      montantTotal: ['', [Validators.required, Validators.min(1)]],
      contributionIndividuelle: ['', [Validators.required, Validators.min(1)]],
      frequence: ['MENSUELLE', Validators.required],
      dureeMois: ['', [Validators.required, Validators.min(1)]],
      typeTontine: ['STANDARD'],
      idProduit: [null],
      nombreParticipantsMax: ['', [Validators.min(2)]],
      estPublique: [false]
    });
  }

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.listerActifs().subscribe({
      next: (response) => {
        this.produits = response.data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.tontineForm.valid) {
      this.loading = true;
      const formValue = this.tontineForm.value;
      const tontineData = {
        ...formValue,
        idAdmin: this.currentUserId,
        montantTotal: parseFloat(formValue.montantTotal),
        contributionIndividuelle: parseFloat(formValue.contributionIndividuelle),
        dureeMois: parseInt(formValue.dureeMois),
        nombreParticipantsMax: formValue.nombreParticipantsMax ? parseInt(formValue.nombreParticipantsMax) : null,
        idProduit: formValue.idProduit || null
      };

      this.tontineService.creerTontine(tontineData).subscribe({
        next: (response) => {
          this.router.navigate(['/tontines', response.data.idTontine]);
        },
        error: (err) => {
          console.error('Erreur lors de la création de la tontine:', err);
          alert('Erreur lors de la création de la tontine');
          this.loading = false;
        }
      });
    }
  }

  onTypeChange(): void {
    const typeTontine = this.tontineForm.get('typeTontine')?.value;
    if (typeTontine === 'BUSINESS') {
      this.tontineForm.get('idProduit')?.setValidators([Validators.required]);
      this.tontineForm.get('nombreParticipantsMax')?.setValidators([Validators.required, Validators.min(2)]);
    } else {
      this.tontineForm.get('idProduit')?.clearValidators();
      this.tontineForm.get('nombreParticipantsMax')?.clearValidators();
    }
    this.tontineForm.get('idProduit')?.updateValueAndValidity();
    this.tontineForm.get('nombreParticipantsMax')?.updateValueAndValidity();
  }
}

