import { Routes } from '@angular/router';
import { HomeComponent } from '../pages/home-component/home-component';
import { MarketComponent } from '../pages/market-component/market-component';
import { ContractsComponent } from '../pages/contracts-component/contracts-component';
import {EntreprisesComponent} from '../pages/entreprises-component/entreprises-component';
import {DossiersComponent} from '../pages/dossiers-component/dossiers-component';
import {UsersComponent} from '../pages/users-component/users-component';

export const routes: Routes = [{
  path:"home",
  component:HomeComponent,
},
  {
    path:"markets",
    component:MarketComponent,
  },
  {
    path:"contracts",
    component:ContractsComponent,
  },

  {
    path:"entreprises",
    component:EntreprisesComponent,
  },

  {
    path:"dossiers",
    component:DossiersComponent,
  },
  {
    path:"users",
    component:UsersComponent,
  }

];
