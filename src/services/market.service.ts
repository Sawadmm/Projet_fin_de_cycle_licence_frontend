import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Market } from '../models/market.model';

@Injectable({
  providedIn: 'root',
})
export class MarketService {
  private apiUrl = "http://localhost:8080/markets";

  constructor(private http: HttpClient) {}

  getMarkets(): Observable<Market[]> {
    return this.http.get<Market[]>(this.apiUrl);
  }

  getOneMarket(id: number): Observable<Market> {
    return this.http.get<Market>(`${this.apiUrl}/${id}`);
  }
}
