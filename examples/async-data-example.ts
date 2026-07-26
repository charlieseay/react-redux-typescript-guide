import {
  AsyncData,
  AsyncDataUtils,
  AsyncDataGuards,
  createAsyncAction,
  createAsyncDataReducer,
  createAsyncDataSelectors,
} from '../src/redux/async-data';

/**
 * Example: Modeling async user data with ADT
 */

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// 1. Define actions
const userActions = createAsyncAction<User, ApiError>('FETCH_USER');

// 2. Create reducer
const userReducer = createAsyncDataReducer<User, ApiError>(userActions);

// 3. Create selectors
const userSelectors = createAsyncDataSelectors<User, ApiError>(
  (state: any) => state.user
);

// 4. Usage in components
function renderUserUI(state: any) {
  const userData = userSelectors.selectAsyncData(state);

  // Pattern matching with fold
  return AsyncDataUtils.fold(userData, {
    notAsked: () => '<div>Click to load user</div>',
    loading: () => '<div>Loading...</div>',
    success: (user) => `<div>${user.name} (${user.email})</div>`,
    failure: (error) => `<div>Error: ${error.message}</div>`,
  });
}

// 5. Usage in selectors
function selectUserName(state: any): string | null {
  return AsyncDataUtils.fold(userSelectors.selectAsyncData(state), {
    notAsked: () => null,
    loading: () => null,
    success: (user) => user.name,
    failure: () => null,
  });
}

// 6. Chaining operations
function processUserData(userData: AsyncData<User, ApiError>): AsyncData<string, ApiError> {
  return AsyncDataUtils.map(userData, (user) => user.email);
}

// 7. Error handling
function handleUserError(userData: AsyncData<User, ApiError>): AsyncData<User, string> {
  return AsyncDataUtils.mapError(userData, (error) => error.message);
}

export { renderUserUI, selectUserName, processUserData, handleUserError };
