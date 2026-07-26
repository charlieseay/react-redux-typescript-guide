import { AsyncData, success, failure, loading, notAsked, fold } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataState, initialAsyncDataState } from '../redux/async-data-reducer';
import { createAsyncThunk } from '../redux/async-data-thunk';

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

// Example: Async data state for users
export type UserAsyncData = AsyncData<User, UserError>;

// Example: Redux state
export interface UserState extends AsyncDataState<User, UserError> {}

// Example: API call
const fetchUserFromAPI = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Example: Thunk action
export const fetchUser = (userId: number) =>
  createAsyncThunk<User, UserError>(
    () => fetchUserFromAPI(userId),
    {
      onSuccess: (user) => console.log('User loaded:', user),
      onFailure: (error) => console.error('Failed to load user:', error),
    }
  );

// Example: Reducer
export const userReducer = createAsyncDataReducer<User, UserError>();

// Example: Selector with fold
export const selectUserDisplay = (state: UserState): string => {
  return fold(
    () => 'Please load a user',
    () => 'Loading user...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error: ${error.message}`
  )(state.data);
};

// Example: Usage in component
export const exampleUsage = () => {
  // Create initial state
  const initialState: UserState = initialAsyncDataState();

  // Simulate loading
  let state = userReducer(initialState, { type: 'ASYNC_DATA_REQUEST' });
  console.log('State after request:', state);

  // Simulate success
  const mockUser: User = { id: 1, name: 'John Doe', email: 'john@example.com' };
  state = userReducer(state, {
    type: 'ASYNC_DATA_SUCCESS',
    payload: mockUser,
  });
  console.log('State after success:', state);
  console.log('Display:', selectUserDisplay(state));

  // Simulate failure
  const mockError: UserError = { code: 'NOT_FOUND', message: 'User not found' };
  state = userReducer(state, {
    type: 'ASYNC_DATA_FAILURE',
    payload: mockError,
  });
  console.log('State after failure:', state);
  console.log('Display:', selectUserDisplay(state));
};
