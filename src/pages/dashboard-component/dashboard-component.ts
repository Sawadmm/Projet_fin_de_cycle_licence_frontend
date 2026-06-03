import { Component, OnInit, signal, computed } from '@angular/core';
import { MarketService } from '../../services/market.service';
import { ContractsService } from '../../services/contracts.service';
import { EntreprisesService } from '../../services/entreprises.service';
import { DossiersService } from '../../services/dossiers.service';
import { Market } from '../../models/market.model';
import { Contract } from '../../models/contract.model';
import { Entreprise } from '../../models/entreprise.model';
import { Dossier } from '../../models/dossier.model';
import { CommonModule } from '@angular/common';
import { GenericTableComponent, TableColumn } from '../../app/shared/generic-table/generic-table';
import { forkJoin } from 'rxjs';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-component',
  standalone: true,
  imports: [CommonModule, GenericTableComponent, RouterLink],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent implements OnInit {
  marketList = signal<Market[]>([]);
  contractList = signal<Contract[]>([]);
  entrepriseList = signal<Entreprise[]>([]);
  dossierList = signal<Dossier[]>([]);

  totalMarkets = computed(() => this.marketList().length);
  totalContracts = computed(() => this.contractList().length);
  totalEntreprises = computed(() => this.entrepriseList().length);
  totalDossiers = computed(() => this.dossierList().length);

  totalBudget = computed(() => {
    return this.marketList().reduce((acc, m) => acc + (m.montant || 0), 0);
  });

  columns: TableColumn[] = [
    { header: 'Nom du Projet', field: 'intitule', type: 'combined', subField: 'lieuLivraisonTravaux' },
    { header: 'Référence', field: 'numeroMarket' },
    { header: 'Type', field: 'typeMarket', type: 'badge' },
    { header: 'Statut', field: 'status', type: 'status' },
    { header: 'Montant', field: 'montant', type: 'currency' },
    { header: 'Actions', field: '', type: 'actions' },
  ];

  constructor(
    private marketService: MarketService,
    private contractsService: ContractsService,
    private entreprisesService: EntreprisesService,
    private dossiersService: DossiersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    forkJoin({
      markets: this.marketService.getMarkets(),
      contracts: this.contractsService.getContracts(),
      entreprises: this.entreprisesService.getEntreprises(),
      dossiers: this.dossiersService.getDossiers()
    }).subscribe(({ markets, contracts, entreprises, dossiers }) => {
      this.marketList.set(markets);
      this.contractList.set(contracts);
      this.entrepriseList.set(entreprises);
      this.dossierList.set(dossiers);
    });
  }

  onViewMarket(market: Market): void {
    this.router.navigate(['/markets', market.id]);
  }

  onViewDossier(dossier: Dossier): void {
    this.router.navigate(['/dossiers', dossier.id]);
  }
}
