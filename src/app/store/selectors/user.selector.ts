import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "../reducers";

const user = createFeatureSelector<UserState>('user');

export const userSelector = createSelector(
  user,
  ({ user }) => user
)

export const userLoadingSelector = createSelector(
  user,
  ({ loading }) => loading
)

export const userErrorSelector = createSelector(
  user,
  ({ error }) => error
)
