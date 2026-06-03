import { Component, OnInit, signal } from '@angular/core';
import { MarketService } from '../../services/market.service';
import { Market } from '../../models/market.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GenericTableComponent, TableColumn } from '../../app/shared/generic-table/generic-table';

@Component({
  selector: 'app-market-component',
  standalone: true,
  imports: [CommonModule, GenericTableComponent],
  templateUrl: './market-component.html',
  styleUrl: './market-component.scss',
})
export class MarketComponent implements OnInit {
  marketList = signal<Market[]>([]);

  columns: TableColumn[] = [
    { header: 'N° Marché', field: 'numeroMarket', type: 'combined', subField: 'intitule' },
    { header: 'Objet', field: 'objet' },
    { header: 'Montant', field: 'montant', type: 'currency' },
    { header: 'Délai', field: 'delaiExecution' },
    { header: 'Type', field: 'typeMarket', type: 'badge' },
    { header: 'Statut', field: 'status', type: 'status' },
    { header: 'Actions', field: '', type: 'actions' },
  ];

  constructor(private marketService: MarketService, private router: Router) {}

  ngOnInit(): void {
    this.marketService.getMarkets().subscribe((data) => {
      this.marketList.set(data);
    });
  }

  onView(market: Market): void {
    this.router.navigate(['/markets', market.id]);
  }
}
