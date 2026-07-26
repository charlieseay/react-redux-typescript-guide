import { createAsyncDataReducer, AsyncDataState, AsyncDataAction } from '../redux/async-data-reducer';
import { User, ApiError } from './user-example';

export type UserState = AsyncDataState<ApiError, User>;

export const userReducer = createAsyncDataReducer<ApiError, User>();

// Example usage in a Redux store
export const exampleUserReducerUsage = () => {
  const initialState = userReducer(undefined, { type: 'INIT' } as any);
  console.log('Initial state:', initialState);

  const loadingState = userReducer(initialState, { type: 'FETCH_REQUEST' });
  console.log('Loading state:', loadingState);

  const successState = userReducer(loadingState, {
    type: 'FETCH_SUCCESS',
    payload: {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
    },
  });
  console.log('Success state:', successState);

  const failureState = userReducer(successState, {
    type: 'FETCH_FAILURE',
    payload: {
      code: 'FETCH_ERROR',
      message: 'Failed to fetch user',
    },
  });
  console.log('Failure state:', failureState);
};
