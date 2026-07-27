import { AsyncData, asyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { createAsyncThunk } from '../redux/async-data-thunk';
import { createAsyncDataSelectors } from '../redux/async-data-selectors';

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

// State
export interface UserState {
  user: AsyncData<User, ApiError>;
}

// Initial state
export const initialUserState: UserState = {
  user: asyncData.notAsked<User, ApiError>(),
};

// Reducer
export const userReducer = createAsyncDataReducer<User, ApiError>(
  asyncData.notAsked<User, ApiError>()
);

// API call
const fetchUserFromApi = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Error handler
const handleUserApiError = (error: unknown): ApiError => {
  if (error instanceof Error) {
    return {
      code: 'FETCH_ERROR',
      message: error.message,
    };
  }
  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred',
  };
};

// Thunk
export const fetchUser = (userId: number) =>
  createAsyncThunk<User, ApiError>(
    () => fetchUserFromApi(userId),
    handleUserApiError
  );

// Selectors
export const userSelectors = createAsyncDataSelectors<User, ApiError>();
