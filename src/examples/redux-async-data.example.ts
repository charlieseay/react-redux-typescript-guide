import { createAsyncDataReducer, asyncDataSuccess, asyncDataFailure, asyncDataRequest } from '../redux/async-data-reducer';
import { createAsyncDataSelectors } from '../redux/async-data-selectors';
import { RemoteData, notAsked } from '../redux/async-data-adt';

// Example: User data type
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: string;
  message: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<ApiError, User>(notAsked());

// Create selectors
const userSelectors = createAsyncDataSelectors<ApiError, User>();

// Example state
const initialState = { data: notAsked<ApiError, User>() };

// Simulate reducer actions
const loadingState = userReducer(initialState, asyncDataRequest());
console.log('Loading state:', loadingState);

const successState = userReducer(loadingState, asyncDataSuccess({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
}));
console.log('Success state:', successState);

const failureState = userReducer(initialState, asyncDataFailure({
  code: 'NETWORK_ERROR',
  message: 'Failed to fetch user',
}));
console.log('Failure state:', failureState);

// Use selectors
console.log('Is loading:', userSelectors.selectIsLoading(loadingState));
console.log('Is success:', userSelectors.selectIsSuccess(successState));
console.log('Is failure:', userSelectors.selectIsFailure(failureState));
console.log('Get data:', userSelectors.selectData(successState));
console.log('Get error:', userSelectors.selectError(failureState));
