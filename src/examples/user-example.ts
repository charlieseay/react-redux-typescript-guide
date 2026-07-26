import { AsyncData, success, failure, loading, notAsked, fold, map } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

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

// Example: Reducer for user data
export const userReducer = createAsyncDataReducer<User, UserError>();

// Example: Thunk for fetching user
export const fetchUser = (userId: number) =>
  createAsyncDataThunk<User, UserError>({
    onRequest: async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw { code: 'FETCH_ERROR', message: 'Failed to fetch user' };
      }
      return response.json();
    },
    onSuccess: (user) => {
      console.log('User fetched successfully:', user);
    },
    onFailure: (error) => {
      console.error('Failed to fetch user:', error);
    },
  });

// Example: Using fold for pattern matching
export const getUserDisplayName = (userData: AsyncData<User, UserError>): string => {
  return fold(
    () => 'Not loaded',
    () => 'Loading...',
    (user) => user.name,
    (error) => `Error: ${error.message}`,
    userData
  );
};

// Example: Using map for transforming data
export const getUserEmail = (userData: AsyncData<User, UserError>): AsyncData<string, UserError> => {
  return map((user) => user.email, userData);
};
