import { AsyncData, asyncData, isSuccess, isLoading, foldAsyncData, mapAsyncData } from './async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './async-data-reducer';
import { createAsyncThunk, createAsyncDataMiddleware } from './async-data-middleware';

// Example: User data
interface User {
  id: number;
  name: string;
  email: string;
}

interface UserError {
  code: string;
  message: string;
}

// Create reducer and actions for user data
const userReducer = createAsyncDataReducer<User, UserError>(
  asyncData.notAsked<User, UserError>()
);

const userActions = createAsyncDataActions<User, UserError>();

// Example reducer state
type UserState = AsyncData<User, UserError>;

// Example: Using in a component (pseudo-code)
const renderUserData = (userData: UserState): string => {
  return foldAsyncData(userData, {
    notAsked: () => 'Click to load user',
    loading: () => 'Loading user...',
    success: (user) => `User: ${user.name} (${user.email})`,
    failure: (error) => `Error: ${error.message}`,
  });
};

// Example: Using map to transform data
const userNameData = mapAsyncData(
  asyncData.success<User, UserError>({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  }),
  (user) => user.name
);

// Example: Async thunk for fetching user
const fetchUserThunk = createAsyncThunk<User, UserError>(
  async () => {
    const response = await fetch('/api/user');
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  },
  (user) => userActions.success(user),
  (error) => userActions.failure({ code: 'FETCH_ERROR', message: error })
);

// Example: Reducer usage
const initialState: UserState = asyncData.notAsked<User, UserError>();

const state1 = userReducer(initialState, userActions.request());
console.log('After request:', state1); // { type: 'Loading' }

const state2 = userReducer(state1, userActions.success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
}));
console.log('After success:', state2); // { type: 'Success', payload: {...} }

const state3 = userReducer(state2, userActions.failure({
  code: 'ERROR',
  message: 'Something went wrong',
}));
console.log('After failure:', state3); // { type: 'Failure', error: {...} }

export { renderUserData, userNameData, fetchUserThunk, userReducer, userActions };
