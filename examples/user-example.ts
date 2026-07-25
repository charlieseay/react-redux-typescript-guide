import { AsyncData, mapAsyncData, bindAsyncData, foldAsyncData } from '../src/redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../src/redux/async-data-reducer';
import { createAsyncDataThunk } from '../src/redux/async-data-middleware';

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

// Example reducer
const userReducer = createAsyncDataReducer<User, UserError>(
  AsyncData.notAsked()
);

// Example actions
const userActions = createAsyncDataActions<User, UserError>();

// Example API call
const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Example thunk
const fetchUserThunk = (userId: number) =>
  createAsyncDataThunk(
    () => fetchUser(userId),
    (user) => userActions.success(user),
    (error) => userActions.failure({ code: 'FETCH_ERROR', message: error.message }),
    () => userActions.request()
  );

// Example: Using ADT functions
const exampleAsyncData: AsyncData<User, UserError> = AsyncData.success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Map example
const userNames = mapAsyncData((user) => user.name, exampleAsyncData);

// Fold example
const result = foldAsyncData(exampleAsyncData, {
  notAsked: () => 'Not asked',
  loading: () => 'Loading...',
  success: (user) => `User: ${user.name}`,
  failure: (error) => `Error: ${error.message}`,
});

console.log(result); // Output: "User: John Doe"
