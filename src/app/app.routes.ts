import { Routes } from '@angular/router';
import { HomeComponent } from '../pages/home-component/home-component';
import { MarketComponent } from '../pages/market-component/market-component';
import { ContractsComponent } from '../pages/contracts-component/contracts-component';
import {EntreprisesComponent} from '../pages/entreprises-component/entreprises-component';
import {DossiersComponent} from '../pages/dossiers-component/dossiers-component';
import {UsersComponent} from '../pages/users-component/users-component';
import { DashboardComponent } from '../pages/dashboard-component/dashboard-component';
import { MarketDetailComponent } from '../pages/market-detail/market-detail';
import { ContractDetailComponent } from '../pages/contract-detail/contract-detail';
import { EntrepriseDetailComponent } from '../pages/entreprise-detail/entreprise-detail';
import { DossierDetailComponent } from '../pages/dossier-detail/dossier-detail';

export const routes: Routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    component: DashboardComponent,
  },
  {
    path: "home",
    component: HomeComponent,
  },
  {
    path:"markets",
    component:MarketComponent,
  },
  {
    path:"markets/:id",
    component:MarketDetailComponent,
  },
  {
    path:"contracts",
    component:ContractsComponent,
  },
  {
    path:"contracts/:id",
    component:ContractDetailComponent,
  },
  {
    path:"entreprises",
    component:EntreprisesComponent,
  },
  {
    path:"entreprises/:id",
    component:EntrepriseDetailComponent,
  },
  {
    path:"dossiers",
    component:DossiersComponent,
  },
  {
    path:"dossiers/:id",
    component:DossierDetailComponent,
  },
  {
    path:"users",
    component:UsersComponent,
  }

];
