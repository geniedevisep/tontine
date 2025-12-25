import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LayoutComponent } from './components/layout/layout.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TontineListComponent } from './components/tontine/tontine-list/tontine-list.component';
import { TontineCreateComponent } from './components/tontine/tontine-create/tontine-create.component';
import { TontineDetailComponent } from './components/tontine/tontine-detail/tontine-detail.component';
import { ProduitListComponent } from './components/produit/produit-list/produit-list.component';
import { ProduitCreateComponent } from './components/produit/produit-create/produit-create.component';
import { ProduitDetailComponent } from './components/produit/produit-detail/produit-detail.component';
import { CommandeListComponent } from './components/commande/commande-list/commande-list.component';
import { CommandeDetailComponent } from './components/commande/commande-detail/commande-detail.component';
import { CommandeCreateComponent } from './components/commande/commande-create/commande-create.component';
import { NotificationComponent } from './components/notification/notification.component';

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    NavbarComponent,
    DashboardComponent,
    TontineListComponent,
    TontineCreateComponent,
    TontineDetailComponent,
    ProduitListComponent,
    ProduitCreateComponent,
    ProduitDetailComponent,
    CommandeListComponent,
    CommandeDetailComponent,
    CommandeCreateComponent,
    NotificationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
