import { AsyncData, success, failure, loading, notAsked } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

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

// Example: Reducer setup
const userReducer = createAsyncDataReducer<User, UserError>(notAsked<User, UserError>());

// Example: Actions
const userActions = createAsyncDataActions<User, UserError>();

// Example: Thunk
const fetchUserThunk = (userId: number) =>
  createAsyncDataThunk<User, UserError>(
    () => fetchUserFromAPI(userId),
    handleUserError
  );

// Example: Usage in component selector
export const selectUserData = (state: { user: AsyncData<User, UserError> }) =>
  state.user;

export const selectUserIsLoading = (state: { user: AsyncData<User, UserError> }) =>
  state.user.type === 'Loading';

export const selectUserValue = (state: { user: AsyncData<User, UserError> }) => {
  if (state.user.type === 'Success') {
    return state.user.data;
  }
  return null;
};

export const selectUserError = (state: { user: AsyncData<User, UserError> }) => {
  if (state.user.type === 'Failure') {
    return state.user.error;
  }
  return null;
};
