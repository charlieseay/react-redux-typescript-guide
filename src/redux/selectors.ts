import { RootState } from './store';
import { RemoteData, fold, isLoading, isFailure, isSuccess } from './async-data-adt';

// User selectors
export const selectUsers = (state: RootState) => state.users;

export const selectUsersLoading = (state: RootState) =>
  isLoading(state.users);

export const selectUsersError = (state: RootState) =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(state.users);

export const selectUsersData = (state: RootState) =>
  fold(
    () => [],
    () => [],
    () => [],
    (data) => data
  )(state.users);

// Post selectors
export const selectPosts = (state: RootState) => state.posts;

export const selectPostsLoading = (state: RootState) =>
  isLoading(state.posts);

export const selectPostsError = (state: RootState) =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(state.posts);

export const selectPostsData = (state: RootState) =>
  fold(
    () => [],
    () => [],
    () => [],
    (data) => data
  )(state.posts);

// Current user selectors
export const selectCurrentUser = (state: RootState) => state.currentUser;

export const selectCurrentUserLoading = (state: RootState) =>
  isLoading(state.currentUser);

export const selectCurrentUserError = (state: RootState) =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(state.currentUser);

export const selectCurrentUserData = (state: RootState) =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(state.currentUser);
