import {Component, OnInit} from '@angular/core';
import {MarketService} from '../../services/market.service';
import {EntreprisesService} from '../../services/entreprises.service';

@Component({
  selector: 'app-entreprises-component',
  imports: [],
  templateUrl: './entreprises-component.html',
  styleUrl: './entreprises-component.scss',
})
export class EntreprisesComponent implements OnInit{
  constructor(private entreprisesService:EntreprisesService) {
  }

  ngOnInit(): void {
    this.entreprisesService.getEntrepries().subscribe((data) => {
      console.log(data);

    })
    this.entreprisesService.getOneEntreprises(1).subscribe((data) =>{
      console.log(data);

    })
  }
}
