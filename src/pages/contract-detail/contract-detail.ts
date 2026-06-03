import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContractsService } from '../../services/contracts.service';
import { Contract } from '../../models/contract.model';

@Component({
  selector: 'app-contract-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './contract-detail.html',
})
export class ContractDetailComponent implements OnInit {
  contract = signal<Contract | null>(null);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private contractsService: ContractsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.contractsService.getOneContract(+id).subscribe({
        next: (data) => {
          this.contract.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error fetching contract details', err);
          this.loading.set(false);
        }
      });
    }
  }
}
