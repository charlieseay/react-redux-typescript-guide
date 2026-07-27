import { AsyncData, asyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, asyncDataActions } from '../redux/async-data-reducer';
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

// Example: Initial state
type UserAsyncData = AsyncData<User, UserError>;
const initialUserState: UserAsyncData = asyncData.notAsked();

// Example: Reducer
const userReducer = createAsyncDataReducer<User, UserError>(initialUserState);

// Example: API call
const fetchUserAPI = (userId: number): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: 'John Doe',
          email: 'john@example.com',
        });
      } else {
        reject(new Error('Invalid user ID'));
      }
    }, 1000);
  });
};

// Example: Error handler
const handleUserError = (error: unknown): UserError => {
  if (error instanceof Error) {
    return {
      code: 'USER_FETCH_ERROR',
      message: error.message,
    };
  }
  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred',
  };
};

// Example: Thunk
export const fetchUserThunk = (userId: number) =>
  createAsyncThunk<User, UserError>(
    () => fetchUserAPI(userId),
    handleUserError
  );

// Example: Usage
export const exampleUsage = () => {
  let state: UserAsyncData = initialUserState;

  // Simulate loading
  state = userReducer(state, asyncDataActions.fetchStart<User, UserError>());
  console.log('Loading state:', state);

  // Simulate success
  const user: User = {
    id: 1,
    name: 'Jane Doe',
    email: 'jane@example.com',
  };
  state = userReducer(state, asyncDataActions.fetchSuccess<User, UserError>(user));
  console.log('Success state:', state);

  // Simulate failure
  const error: UserError = {
    code: 'NOT_FOUND',
    message: 'User not found',
  };
  state = userReducer(state, asyncDataActions.fetchFailure<User, UserError>(error));
  console.log('Failure state:', state);
};
