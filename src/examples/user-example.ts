import { RemoteData, success, failure, map, fold } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

// Domain types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: string;
  message: string;
}

// Example: Fetch user from API
export const fetchUserThunk = createAsyncDataThunk<ApiError, User, any>(
  async () => {
    const response = await fetch('/api/users/1');
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  },
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error',
  })
);

// Example: Transform user data
export const getUserDisplayName = (remoteData: RemoteData<ApiError, User>) => {
  return map((user: User) => `${user.name} (${user.email})`)(remoteData);
};

// Example: Pattern matching
export const getUserStatus = (remoteData: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'Not loaded',
    () => 'Loading user...',
    (error) => `Error: ${error.message}`,
    (user) => `Loaded: ${user.name}`
  )(remoteData);
};

// Reducer
export const userReducer = createAsyncDataReducer<ApiError, User>();
