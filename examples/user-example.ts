import { AsyncData, asyncData, isSuccess, isFailure } from '../src/redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../src/redux/async-data-reducer';
import { createAsyncDataSelectors } from '../src/redux/async-data-selectors';
import { createAsyncThunk } from '../src/redux/async-data-thunk';

// Define types
interface User {
  id: number;
  name: string;
  email: string;
}

type UserError = string;

// Create actions
const userActions = createAsyncDataActions<User, UserError>('USER');

// Create reducer
const userReducer = createAsyncDataReducer<User, UserError>(asyncData.notAsked());

// Create selectors
const userSelectors = createAsyncDataSelectors<User, UserError>('user');

// Create async thunk
const fetchUser = createAsyncThunk<User, UserError>(
  'USER',
  async () => {
    const response = await fetch('/api/user');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
  (error) => (error instanceof Error ? error.message : 'Failed to fetch user')
);

// Example usage
const exampleState: AsyncData<User, UserError> = asyncData.loading();

// Using type guards
if (isSuccess(exampleState)) {
  console.log('User:', exampleState.data);
}

if (isFailure(exampleState)) {
  console.error('Error:', exampleState.error);
}

// Using reducer
const newState = userReducer(exampleState, userActions.success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
}));

export { userActions, userReducer, userSelectors, fetchUser };
