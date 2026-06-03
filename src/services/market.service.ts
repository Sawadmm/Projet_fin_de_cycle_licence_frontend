import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MarketService {

  constructor(private http:HttpClient) {

  }
  getMarkets(){
    return this.http.get( "http://localhost:8080/markets");
  }
  getOneMarkets(idMarkets:number){
    return this.http.get("http://localhost:8080/markets/"+ idMarkets)
  }
}
