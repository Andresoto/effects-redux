import { Component, inject, OnInit, signal } from '@angular/core';
import { User } from '../../services/user';
import { UserModel } from '../../models/user.model';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List implements OnInit {

  private readonly usersService = inject(User);

  public users = signal<UserModel[]>([]);

  ngOnInit(): void {
    this.usersService.getUser().subscribe((response) => {
      this.users.set(response);
    });
  }
}
