import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppState } from '../../store/app.reducers';
import { Store } from '@ngrx/store';
import { loadUser } from '../../store/actions';
import { userErrorSelector, userLoadingSelector, userSelector } from '../../store/selectors/user.selector';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserModel } from '../../models/user.model';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly store = inject(Store<AppState>);

  public user = toSignal<UserModel | null>( this.store.select( userSelector ) );
  public loading = toSignal<boolean>( this.store.select( userLoadingSelector ) );
  public error = toSignal<any>( this.store.select( userErrorSelector ) );

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(({ id }) => {
      this.store.dispatch(loadUser({ id }));
    });
  }
}
