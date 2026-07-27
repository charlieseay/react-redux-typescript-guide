import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, asyncDataSuccess, asyncDataFailure } from '../redux/async-data-reducer';
import { createAsyncThunk } from '../redux/async-data-thunk';

// Example: User data type
interface User {
  id: number;
  name: string;
  email: string;
}

interface UserError {
  code: string;
  message: string;
}

// Example: API call
const fetchUserFromAPI = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Example: Error handler
const handleUserError = (error: unknown): UserError => {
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

// Example: Reducer
export const userReducer = createAsyncDataReducer<User, UserError>();

// Example: Thunk
export const fetchUser = (userId: number) =>
  createAsyncThunk<User, UserError>(
    () => fetchUserFromAPI(userId),
    handleUserError
  );

// Example: Usage in component selector
export const selectUserState = (state: { user: AsyncData<User, UserError> }) => state.user;
export const selectUser = (state: { user: AsyncData<User, UserError> }) =>
  state.user.type === 'Success' ? state.user.data : null;
export const selectUserError = (state: { user: AsyncData<User, UserError> }) =>
  state.user.type === 'Failure' ? state.user.error : null;
export const selectUserIsLoading = (state: { user: AsyncData<User, UserError> }) =>
  state.user.type === 'Loading';
