import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UsersState } from "../reducers";

const users = createFeatureSelector<UsersState>('users');

export const usersSelector = createSelector(
  users,
  ({ users }) => users
)

export const usersLoadingSelector = createSelector(
  users,
  ({ loading }) => loading
)

export const usersErrorSelector = createSelector(
  users,
  ({ error }) => error
)
