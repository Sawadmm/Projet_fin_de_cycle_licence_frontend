import {Component, OnInit} from '@angular/core';
import {ContractsService} from '../../services/contracts.service';
@Component({
  selector: 'app-contracts-component',
  imports: [],
  templateUrl: './contracts-component.html',
  styleUrl: './contracts-component.scss',
})
export class ContractsComponent implements OnInit {
  contractList:any=[];
  constructor(private contractsService: ContractsService) {
  }

  ngOnInit(): void {
    this.contractsService.getContracts().subscribe((data) => {
      this.contractList = data;
      console.log(data);
    })

        this.contractsService.getOneContracts(1).subscribe((data) =>{
      console.log(data);

    })
  }
}
