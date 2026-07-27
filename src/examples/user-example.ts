import { AsyncData, success, failure, loading, notAsked } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataState } from '../redux/async-data-reducer';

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

// Example: Initial state
export const initialUserState: AsyncDataState<User, UserError> = {
  data: notAsked(),
};

// Example: Reducer
export const userReducer = createAsyncDataReducer<User, UserError>(notAsked());

// Example: Usage in component
export const exampleUsage = () => {
  // Creating async data states
  const notAskedState: AsyncData<User> = notAsked();
  const loadingState: AsyncData<User> = loading();
  const successState: AsyncData<User> = success({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  });
  const failureState: AsyncData<User, UserError> = failure({
    code: 'USER_NOT_FOUND',
    message: 'User not found',
  });

  // Using reducer
  const state1 = userReducer(initialUserState, { type: 'ASYNC_DATA_REQUEST' });
  const state2 = userReducer(state1, {
    type: 'ASYNC_DATA_SUCCESS',
    payload: { id: 1, name: 'John', email: 'john@example.com' },
  });
  const state3 = userReducer(state2, {
    type: 'ASYNC_DATA_FAILURE',
    payload: { code: 'ERROR', message: 'Failed to fetch' },
  });
  const state4 = userReducer(state3, { type: 'ASYNC_DATA_RESET' });

  return { state1, state2, state3, state4 };
};
