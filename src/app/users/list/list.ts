import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../services/user';
import { UserModel } from '../../models/user.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.reducers';
import { loadUsers } from '../../store/actions';
import { toSignal } from '@angular/core/rxjs-interop';
import { usersErrorSelector, usersLoadingSelector, usersSelector } from '../../store/selectors/users.selector';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List implements OnInit {

  private readonly usersService = inject(User);
  private readonly store = inject(Store<AppState>);

  public users = toSignal<UserModel[]>( this.store.select( usersSelector ) );
  public loading = toSignal<boolean>( this.store.select( usersLoadingSelector ) );
  public error = toSignal<any>( this.store.select( usersErrorSelector ) );

  ngOnInit(): void {
    // this.usersService.getUser().subscribe((response) => {
    //   this.users.set(response);
    // });
    this.store.dispatch(loadUsers());
  }
}
