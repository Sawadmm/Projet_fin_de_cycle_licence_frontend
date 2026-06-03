import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DossiersService } from '../../services/dossiers.service';
import { Dossier } from '../../models/dossier.model';

@Component({
  selector: 'app-dossier-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dossier-detail.html',
})
export class DossierDetailComponent implements OnInit {
  dossier = signal<Dossier | null>(null);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private dossiersService: DossiersService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.dossiersService.getOneDossier(+id).subscribe({
        next: (data) => {
          this.dossier.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error fetching dossier details', err);
          this.loading.set(false);
        }
      });
    }
  }
}
