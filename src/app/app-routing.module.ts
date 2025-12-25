import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TontineListComponent } from './components/tontine/tontine-list/tontine-list.component';
import { TontineCreateComponent } from './components/tontine/tontine-create/tontine-create.component';
import { TontineDetailComponent } from './components/tontine/tontine-detail/tontine-detail.component';
import { ProduitListComponent } from './components/produit/produit-list/produit-list.component';
import { ProduitCreateComponent } from './components/produit/produit-create/produit-create.component';
import { ProduitDetailComponent } from './components/produit/produit-detail/produit-detail.component';
import { CommandeListComponent } from './components/commande/commande-list/commande-list.component';
import { CommandeCreateComponent } from './components/commande/commande-create/commande-create.component';
import { CommandeDetailComponent } from './components/commande/commande-detail/commande-detail.component';
import { NotificationComponent } from './components/notification/notification.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'tontines', component: TontineListComponent },
      { path: 'tontines/create', component: TontineCreateComponent },
      { path: 'tontines/:id', component: TontineDetailComponent },
      { path: 'produits', component: ProduitListComponent },
      { path: 'produits/create', component: ProduitCreateComponent },
      { path: 'produits/:id', component: ProduitDetailComponent },
      { path: 'commandes', component: CommandeListComponent },
      { path: 'commandes/create', component: CommandeCreateComponent },
      { path: 'commandes/:id', component: CommandeDetailComponent },
      { path: 'notifications', component: NotificationComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
