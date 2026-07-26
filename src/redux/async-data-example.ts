import { AsyncData, success, failure, loading, notAsked, fold, map } from './async-data-adt';
import { createAsyncDataReducer } from './async-data-reducer';
import { selectAsyncData, selectIsLoading, selectData } from './async-data-selectors';

// Example: User data
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UserError {
  code: string;
  message: string;
}

// Example reducer
export const userReducer = createAsyncDataReducer<User, UserError>(notAsked());

// Example state
export interface AppState {
  user: AsyncData<User, UserError>;
}

// Example selectors
export const selectUserData = (state: AppState): AsyncData<User, UserError> =>
  selectAsyncData({ data: state.user });

export const selectUserIsLoading = (state: AppState): boolean =>
  selectIsLoading({ data: state.user });

export const selectUser = (state: AppState): User | null =>
  selectData({ data: state.user });

// Example usage of fold
export const renderUserUI = (userData: AsyncData<User, UserError>): string => {
  return fold(
    () => 'Not asked yet',
    () => 'Loading...',
    (user) => `Welcome, ${user.name}!`,
    (error) => `Error: ${error.message}`,
  )(userData);
};

// Example usage of map
export const getUserDisplayName = (userData: AsyncData<User, UserError>): AsyncData<string, UserError> => {
  return map((user) => `${user.name} (${user.email})`)(userData);
};
