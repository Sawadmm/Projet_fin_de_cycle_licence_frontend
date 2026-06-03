import {Component, OnInit} from '@angular/core';
import {MarketService} from '../../services/market.service';

@Component({
  selector: 'app-market-component',
  imports: [],
  templateUrl: './market-component.html',
  styleUrl: './market-component.scss',
})
export class MarketComponent implements OnInit{
  marketList:any=[];
  constructor(private marketService:MarketService) {
  }

  ngOnInit(): void {
        this.marketService.getMarkets().subscribe((data)=>{
          this.marketList = data;
          console.log(data);

        })
    this.marketService.getOneMarkets(1  ).subscribe((data) =>{
      console.log(data);

    })
    }
}
