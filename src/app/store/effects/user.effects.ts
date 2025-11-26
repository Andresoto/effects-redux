import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as userActions from "../actions";
import { catchError, exhaustMap, map, mergeMap, of, tap } from "rxjs";
import { User } from "../../services/user";


@Injectable()
export class UserEffects {

  private readonly actions$ = inject(Actions);
  private readonly userService = inject(User);

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType( userActions.loadUser ),
      exhaustMap(
        ( action ) => this.userService.getUserById( action.id ).pipe(
          map(user => userActions.loadUserSuccess({ user })),
          catchError( error => of(userActions.loadUserFailure({ payload: error })) )
        )
      )
    )
  );
}
