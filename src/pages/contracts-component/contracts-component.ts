import { Component, OnInit, signal } from '@angular/core';
import { ContractsService } from '../../services/contracts.service';
import { Contract } from '../../models/contract.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GenericTableComponent, TableColumn } from '../../app/shared/generic-table/generic-table';

@Component({
  selector: 'app-contracts-component',
  standalone: true,
  imports: [CommonModule, GenericTableComponent],
  templateUrl: './contracts-component.html',
  styleUrl: './contracts-component.scss',
})
export class ContractsComponent implements OnInit {
  contractList = signal<Contract[]>([]);

  columns: TableColumn[] = [
    { header: 'N° Contrat', field: 'numeroContract', type: 'combined', subField: 'description' },
    { header: 'Budget', field: 'budget', type: 'currency' },
    { header: 'Statut', field: 'statusContrat', type: 'status' },
    { header: 'Actions', field: '', type: 'actions' },
  ];

  constructor(private contractsService: ContractsService, private router: Router) {}

  ngOnInit(): void {
    this.contractsService.getContracts().subscribe((data) => {
      this.contractList.set(data);
    });
  }

  onView(contract: Contract): void {
    this.router.navigate(['/contracts', contract.id]);
  }
}
