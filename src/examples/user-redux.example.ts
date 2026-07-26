import { createAsyncDataReducer, AsyncDataAction, AsyncDataState } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunks';
import {
  selectAsyncData,
  selectAsyncDataIsLoading,
  selectAsyncDataValue,
  selectAsyncDataError,
} from '../redux/async-data-selectors';
import { notAsked } from '../redux/async-data-adt';

// Example: User type
interface User {
  id: number;
  name: string;
  email: string;
}

type UserError = 'NetworkError' | 'NotFound' | 'ServerError';

// Create reducer
const userReducer = createAsyncDataReducer<UserError, User>(notAsked());

// Example state
const initialState: AsyncDataState<UserError, User> = {
  data: notAsked(),
};

// Simulate reducer actions
let state = initialState;

// Request action
state = userReducer(state, { type: 'ASYNC_DATA_REQUEST' });
console.log('After request:', selectAsyncDataIsLoading(state)); // true

// Success action
const user: User = { id: 1, name: 'John Doe', email: 'john@example.com' };
state = userReducer(state, { type: 'ASYNC_DATA_SUCCESS', payload: user });
console.log('After success:', selectAsyncDataValue(state)); // { id: 1, name: 'John Doe', email: 'john@example.com' }

// Failure action
state = userReducer(state, { type: 'ASYNC_DATA_FAILURE', payload: 'NetworkError' });
console.log('After failure:', selectAsyncDataError(state)); // 'NetworkError'

// Reset action
state = userReducer(state, { type: 'ASYNC_DATA_RESET' });
console.log('After reset:', selectAsyncData(state)); // { type: 'NotAsked' }

// Example: Creating a thunk
const fetchUser = (userId: number): ReturnType<typeof createAsyncDataThunk> =>
  createAsyncDataThunk<UserError, User>(
    async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      return response.json();
    },
    (error) => {
      if (error instanceof Error) {
        if (error.message.includes('404')) return 'NotFound';
        if (error.message.includes('500')) return 'ServerError';
      }
      return 'NetworkError';
    },
  );
