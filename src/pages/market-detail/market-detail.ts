import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarketService } from '../../services/market.service';
import { Market } from '../../models/market.model';

@Component({
  selector: 'app-market-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './market-detail.html',
})
export class MarketDetailComponent implements OnInit {
  market = signal<Market | null>(null);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private marketService: MarketService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.marketService.getOneMarket(+id).subscribe({
        next: (data) => {
          this.market.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error fetching market details', err);
          this.loading.set(false);
        }
      });
    }
  }
}
