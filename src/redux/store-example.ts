import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import {
  createAsyncDataReducer,
  createAsyncDataActions,
  AsyncDataState,
} from './async-data-reducer';
import { createAsyncDataThunk } from './async-data-thunk';
import { notAsked } from './async-data-adt';

// Example: User data
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create reducer for users
const usersReducer = createAsyncDataReducer<ApiError, User[]>(notAsked());

// Create actions for users
const usersActions = createAsyncDataActions<ApiError, User[]>();

// Create thunk for fetching users
const fetchUsers = createAsyncDataThunk<ApiError, User[]>(
  async () => {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  },
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error',
  }),
  usersActions
);

// Root state
interface RootState {
  users: AsyncDataState<ApiError, User[]>;
}

// Root reducer
const rootReducer = combineReducers<RootState>({
  users: usersReducer,
});

// Create store
export const store = createStore(rootReducer, applyMiddleware(thunk));

export { fetchUsers, usersActions, usersReducer };
export type { User, ApiError };
