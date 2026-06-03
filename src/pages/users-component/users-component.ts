import { Component, OnInit, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';
import { CommonModule } from '@angular/common';
import { GenericTableComponent, TableColumn } from '../../app/shared/generic-table/generic-table';

@Component({
  selector: 'app-users-component',
  standalone: true,
  imports: [
    CommonModule,
    GenericTableComponent
  ],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
})
export class UsersComponent implements OnInit {
  userList = signal<User[]>([]);

  columns: TableColumn[] = [
    { header: 'Utilisateur', field: 'firstName', type: 'combined', subField: 'email' },
    { header: 'Rôle', field: 'role' },
    { header: 'Statut', field: 'actif', type: 'boolean-status' },
    { header: 'Actions', field: '', type: 'actions' },
  ];

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.usersService.getUsers().subscribe((data) => {
      this.userList.set(data);
    });
  }
}
