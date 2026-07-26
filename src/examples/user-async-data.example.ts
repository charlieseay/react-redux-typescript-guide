import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';

// Example: User data type
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UserError {
  code: string;
  message: string;
}

// Example: State shape
export interface UserState {
  user: AsyncData<User, UserError>;
  users: AsyncData<User[], UserError>;
}

// Example: Initial state
export const initialUserState: UserState = {
  user: { type: 'NotAsked' },
  users: { type: 'NotAsked' },
};

// Example: Actions
export const userActions = createAsyncDataActions<User, UserError>('USER');
export const usersActions = createAsyncDataActions<User[], UserError>('USERS');

// Example: Reducers
export const userReducer = createAsyncDataReducer<User, UserError>({ type: 'NotAsked' });
export const usersReducer = createAsyncDataReducer<User[], UserError>({ type: 'NotAsked' });

// Example: Usage in component
export const exampleUsage = () => {
  // Dispatching actions
  // dispatch(userActions.request());
  // dispatch(userActions.success({ id: 1, name: 'John', email: 'john@example.com' }));
  // dispatch(userActions.failure({ code: 'FETCH_ERROR', message: 'Failed to fetch user' }));

  // Using selectors
  // const user = selectAsyncDataValue(state.user);
  // const isLoading = selectAsyncDataLoading(state.user);
  // const error = selectAsyncDataError(state.user);
};
