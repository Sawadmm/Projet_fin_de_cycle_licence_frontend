import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ContractsService {
  constructor(private http:HttpClient) {

  }
  getContracts(){
    return this.http.get( "http://localhost:8080/contracts");
  }
  getOneContracts(idContracts:number){
    return this.http.get("http://localhost:8080/contracts/"+ idContracts)
  }
}
