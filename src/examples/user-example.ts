import { AsyncData, success, failure, loading, notAsked, fold } from '../redux/async-data-adt';
import { AsyncDataState, asyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { createAsyncThunk } from '../redux/async-data-thunk';

// Example: User data
interface User {
  id: number;
  name: string;
  email: string;
}

class UserError extends Error {
  constructor(public code: string, message: string) {
    super(message);
    this.name = 'UserError';
  }
}

// Example reducer state
type UserState = AsyncDataState<User, UserError>;

// Example async thunk
const fetchUser = (userId: number) =>
  createAsyncThunk<User, UserError>(
    async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new UserError('FETCH_FAILED', `Failed to fetch user ${userId}`);
      }
      return response.json();
    },
    (error) => {
      if (error instanceof UserError) {
        return error;
      }
      return new UserError('UNKNOWN_ERROR', String(error));
    }
  );

// Example usage with fold
const renderUserData = (asyncData: AsyncData<User, UserError>): string => {
  return fold(
    () => 'User data not requested',
    () => 'Loading user data...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error [${error.code}]: ${error.message}`
  )(asyncData);
};

// Example reducer usage
const userReducer = (state: UserState = { data: notAsked() }, action: AsyncDataAction<User, UserError>): UserState => {
  return asyncDataReducer(state, action);
};

export { fetchUser, renderUserData, userReducer, UserError, type User, type UserState };
