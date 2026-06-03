import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DossiersService {
  constructor(private http:HttpClient) {

  }
  getDossiers(){
    return this.http.get( "http://localhost:8080/dossiers");
  }
  getOneDossiers(idDossiers:number){
    return this.http.get("http://localhost:8080/dossiers/"+ idDossiers)
  }
}
