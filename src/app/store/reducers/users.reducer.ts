import { createReducer, on } from "@ngrx/store";
import { UserModel } from "../../models/user.model";
import { loadUsers, loadUsersFailure, loadUsersSuccess } from "../actions";


export interface UsersState {
  users: UserModel[];
  loaded: boolean;
  loading: boolean;
  error: any;
}

const usersInitialState: UsersState = {
  users: [],
  loaded: false,
  loading: false,
  error: null,
};

export const usersReducer = createReducer(
  usersInitialState,

  on(loadUsers, (state) => ({...state, loading: true })),

  on(loadUsersSuccess, (state, { users }) => ({
    ...state,
    loading: false,
    loaded: true,
    users: [...users],
  })),

  on(loadUsersFailure, (state, { payload }) => ({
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
