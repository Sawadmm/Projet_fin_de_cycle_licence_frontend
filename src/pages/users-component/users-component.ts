import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-users-component',
  standalone: true,
  imports: [
    FloatLabelModule,   // ← FloatLabel → FloatLabelModule
    FormsModule,        // ← était importé mais pas dans imports[]
    InputTextModule     // ← nécessaire pour pInputText
  ],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
})
export class UsersComponent implements OnInit {

  value: string = '';  // ← string simple, pas importé depuis primeng

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.usersService.getUsers().subscribe((data) => {
      console.log(data);
    });

    this.usersService.getoneUsers(1).subscribe((data) => {
      console.log(data);
    });
  }
}
