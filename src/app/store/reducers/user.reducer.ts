import { createReducer, on } from "@ngrx/store";
import { UserModel } from "../../models/user.model";
import { loadUser, loadUserFailure, loadUserSuccess } from "../actions";


export interface UserState {
  id: string | null;
  user: UserModel | null;
  loaded: boolean;
  loading: boolean;
  error: any;
}

const userInitialState: UserState = {
  id: null,
  user: null,
  loaded: false,
  loading: false,
  error: null,
};

export const userReducer = createReducer(
  userInitialState,

  on(loadUser, (state, { id }) => ({...state, loading: true, id })),

  on(loadUserSuccess, (state, { user }) => ({
    ...state,
    loading: false,
    loaded: true,
    user: {...user},
  })),

  on(loadUserFailure, (state, { payload }) => ({
    ...state,
    loading: false,
    loaded: false,
    error: {
      url: payload.url,
      name: payload.name,
      message: payload.message
     },
  }))

)
