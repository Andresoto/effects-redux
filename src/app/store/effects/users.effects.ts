import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as usersActions from "../actions/users.actions";
import { catchError, exhaustMap, map, mergeMap, of, tap } from "rxjs";
import { User } from "../../services/user";


@Injectable()
export class UsersEffects {

  private readonly actions$ = inject(Actions);
  private readonly userService = inject(User);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType( usersActions.loadUsers ),
      exhaustMap(
        () => this.userService.getUser().pipe(
          map(users => usersActions.loadUsersSuccess({ users })),
          catchError( error => of(usersActions.loadUsersFailure({ payload: error })) )
        )
      )
    )
  );
}
