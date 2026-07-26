import { AsyncData, success, failure, loading, notAsked, fold, map } from '../src/redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from '../src/redux/async-data-reducer';
import { createAsyncThunk } from '../src/redux/async-data-thunk';

// Example: User data type
interface User {
  id: number;
  name: string;
  email: string;
}

class UserNotFoundError extends Error {
  constructor(id: number) {
    super(`User with id ${id} not found`);
    this.name = 'UserNotFoundError';
  }
}

// Example: Async function to fetch user
const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new UserNotFoundError(userId);
  }
  return response.json();
};

// Example: Create reducer for user data
const userDataReducer = createAsyncDataReducer<User, UserNotFoundError>();

// Example: Create thunk for fetching user
const fetchUserThunk = (userId: number) =>
  createAsyncThunk(
    () => fetchUser(userId),
    {
      onRequest: () => console.log('Fetching user...'),
      onSuccess: (user) => console.log('User fetched:', user),
      onFailure: (error) => console.error('Failed to fetch user:', error),
    }
  );

// Example: Using fold to handle all cases
const displayUserData = (data: AsyncData<User, UserNotFoundError>): string => {
  return fold(
    () => 'User data not requested yet',
    () => 'Loading user data...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error: ${error.message}`,
    data
  );
};

// Example: Using map to transform data
const getUserEmail = (data: AsyncData<User, UserNotFoundError>): AsyncData<string, UserNotFoundError> => {
  return map((user) => user.email, data);
};

// Example usage
const exampleUsage = () => {
  // Initial state
  let state = { data: notAsked<User, UserNotFoundError>() };
  console.log(displayUserData(state.data)); // "User data not requested yet"

  // Loading state
  state = userDataReducer(state, { type: 'ASYNC_DATA_REQUEST' });
  console.log(displayUserData(state.data)); // "Loading user data..."

  // Success state
  const mockUser: User = { id: 1, name: 'John Doe', email: 'john@example.com' };
  state = userDataReducer(state, { type: 'ASYNC_DATA_SUCCESS', payload: mockUser });
  console.log(displayUserData(state.data)); // "User: John Doe (john@example.com)"

  // Transform data
  const emailData = getUserEmail(state.data);
  console.log(displayUserData(emailData as any)); // "User: john@example.com (...)"

  // Failure state
  const error = new UserNotFoundError(999);
  state = userDataReducer(state, { type: 'ASYNC_DATA_FAILURE', payload: error });
  console.log(displayUserData(state.data)); // "Error: User with id 999 not found"
};

export { exampleUsage, fetchUserThunk, userDataReducer };
