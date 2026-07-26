import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

// Example: User data type
export interface User {
  id: number;
  name: string;
  email: string;
}

export type UserError = string;

// Initial state
export const initialUserState: AsyncData<User, UserError> = { type: 'NotAsked' };

// Reducer
export const userReducer = createAsyncDataReducer<User, UserError>(initialUserState);

// Thunk action
export const fetchUser = (userId: number) =>
  createAsyncDataThunk<User, UserError>('FETCH_USER', {
    request: async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      return response.json();
    },
    onSuccess: (user) => {
      console.log('User loaded successfully:', user);
    },
    onFailure: (error) => {
      console.error('Failed to load user:', error);
    },
  });
