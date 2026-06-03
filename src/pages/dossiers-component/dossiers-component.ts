import {Component, OnInit, signal} from '@angular/core';
import {MarketService} from '../../services/market.service';
import {DossiersService} from '../../services/dossiers.service';
import {Card} from 'primeng/card';

@Component({
  selector: 'app-dossiers-component',
  imports: [
    Card
  ],
  templateUrl: './dossiers-component.html',
  styleUrl: './dossiers-component.scss',
})
export class DossiersComponent implements OnInit {
  protected dossierList= signal<any>([]);
  constructor(private dossiersService: DossiersService) {
  }

  ngOnInit(): void {
    this.dossiersService.getDossiers().subscribe((data) => {
      this.dossierList.update(()=>data);
      console.log(data);

    })
    this.dossiersService.getOneDossiers(1).subscribe((data) =>{
      console.log(data);

    })
  }
}
