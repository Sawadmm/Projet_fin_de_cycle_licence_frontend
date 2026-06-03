import { Component, OnInit, signal } from '@angular/core';
import { EntreprisesService } from '../../services/entreprises.service';
import { Entreprise } from '../../models/entreprise.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GenericTableComponent, TableColumn } from '../../app/shared/generic-table/generic-table';

@Component({
  selector: 'app-entreprises-component',
  standalone: true,
  imports: [CommonModule, GenericTableComponent],
  templateUrl: './entreprises-component.html',
  styleUrl: './entreprises-component.scss',
})
export class EntreprisesComponent implements OnInit {
  entrepriseList = signal<Entreprise[]>([]);

  columns: TableColumn[] = [
    { header: 'Entreprise', field: 'nom', type: 'combined', subField: 'raisonSociale' },
    { header: 'NIF', field: 'nif' },
    { header: 'Email', field: 'email' },
    { header: 'Téléphone', field: 'telephone' },
    { header: 'Statut', field: 'statut', type: 'status' },
    { header: 'Actions', field: '', type: 'actions' },
  ];

  constructor(private entreprisesService: EntreprisesService, private router: Router) {}

  ngOnInit(): void {
    this.entreprisesService.getEntreprises().subscribe((data) => {
      this.entrepriseList.set(data);
    });
  }

  onView(entreprise: Entreprise): void {
    this.router.navigate(['/entreprises', entreprise.id]);
  }
}
