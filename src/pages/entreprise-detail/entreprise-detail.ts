import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EntreprisesService } from '../../services/entreprises.service';
import { Entreprise } from '../../models/entreprise.model';

@Component({
  selector: 'app-entreprise-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './entreprise-detail.html',
})
export class EntrepriseDetailComponent implements OnInit {
  entreprise = signal<Entreprise | null>(null);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private entreprisesService: EntreprisesService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.entreprisesService.getOneEntreprise(+id).subscribe({
        next: (data) => {
          this.entreprise.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error fetching entreprise details', err);
          this.loading.set(false);
        }
      });
    }
  }
}
