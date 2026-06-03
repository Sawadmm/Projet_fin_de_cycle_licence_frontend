import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EntreprisesService {
  constructor(private http:HttpClient) {

  }
  getEntrepries (){
    return this.http.get( "http://localhost:8080/entreprises");
  }

  getOneEntreprises(idEntreprises:number){
    return this.http.get("http://localhost:8080/entreprises/"+ idEntreprises)
  }

}
