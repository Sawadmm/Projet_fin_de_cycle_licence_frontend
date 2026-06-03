import { Component, OnInit, signal } from '@angular/core';
import { DossiersService } from '../../services/dossiers.service';
import { Dossier } from '../../models/dossier.model';
import { Card } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dossiers-component',
  standalone: true,
  imports: [
    Card,
    CommonModule
  ],
  templateUrl: './dossiers-component.html',
  styleUrl: './dossiers-component.scss',
})
export class DossiersComponent implements OnInit {
  protected dossierList = signal<Dossier[]>([]);
  constructor(private dossiersService: DossiersService, private router: Router) {
  }

  ngOnInit(): void {
    this.dossiersService.getDossiers().subscribe((data) => {
      this.dossierList.set(data);
    })
  }

  onView(dossier: Dossier): void {
    this.router.navigate(['/dossiers', dossier.id]);
  }
}
