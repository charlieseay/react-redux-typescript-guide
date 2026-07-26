import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncDataSaga } from '../redux/async-data-saga';
import { selectAsyncDataValue, selectAsyncDataError, selectAsyncDataLoading } from '../redux/async-data-selectors';

// Domain types
export interface User {
  id: number;
  name: string;
  email: string;
}

export type UserError = string;

// State
export interface UserState {
  user: AsyncData<User, UserError>;
}

// Actions
export const userActions = createAsyncDataActions<User, UserError>('FETCH_USER');

// Reducer
export const userReducer = createAsyncDataReducer<User, UserError>();

// API call
const fetchUserFromApi = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Saga
export const userSaga = createAsyncDataSaga<User, UserError>({
  prefix: 'FETCH_USER',
  apiCall: () => fetchUserFromApi(1),
  errorHandler: (error) => (error instanceof Error ? error.message : 'Unknown error'),
});

// Selectors
export const selectUser = (state: UserState): User | null => selectAsyncDataValue(state.user);
export const selectUserError = (state: UserState): UserError | null => selectAsyncDataError(state.user);
export const selectUserLoading = (state: UserState): boolean => selectAsyncDataLoading(state.user);
