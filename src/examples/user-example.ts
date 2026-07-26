import { AsyncData, asyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';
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
const fetchUser = async (userId: number): Promise<User> => {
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
export const userReducer = createAsyncDataReducer<User, UserError>(
  asyncData.notAsked<User, UserError>()
);

// Example: Actions
export const userActions = createAsyncDataActions<User, UserError>();

// Example: Thunk
export const fetchUserThunk = (userId: number) =>
  createAsyncThunk<User, UserError>(
    () => fetchUser(userId),
    handleUserError
  )();

// Example: Usage in component
export const exampleUsage = () => {
  // Initial state
  let state: AsyncData<User, UserError> = asyncData.notAsked<User, UserError>();

  // Simulate request
  state = userReducer(state, userActions.request());
  console.log('Loading:', state); // { type: 'Loading' }

  // Simulate success
  const userData: User = { id: 1, name: 'John Doe', email: 'john@example.com' };
  state = userReducer(state, userActions.success(userData));
  console.log('Success:', state); // { type: 'Success', data: userData }

  // Simulate failure
  const error: UserError = { code: 'FETCH_ERROR', message: 'Network error' };
  state = userReducer(state, userActions.failure(error));
  console.log('Failure:', state); // { type: 'Failure', error }
};
