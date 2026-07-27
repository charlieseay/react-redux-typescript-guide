import { AsyncData, asyncData, foldAsyncData, mapAsyncData, chainAsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncDataSelectors } from '../redux/async-data-selectors';

// Example: User data type
interface User {
  id: number;
  name: string;
  email: string;
}

// Example: Create reducer for User
const userReducer = createAsyncDataReducer<User>(asyncData.notAsked());

// Example: Create actions for User
const userActions = createAsyncDataActions<User>();

// Example: Create selectors for User
const userSelectors = createAsyncDataSelectors<User>();

// Example: Using the ADT
const exampleUsage = () => {
  // Initial state
  let userState: AsyncData<User, string> = asyncData.notAsked();

  // Simulate request
  userState = userReducer(userState, userActions.request());
  console.log('After request:', userState); // { type: 'Loading' }

  // Simulate success
  const mockUser: User = { id: 1, name: 'John Doe', email: 'john@example.com' };
  userState = userReducer(userState, userActions.success(mockUser));
  console.log('After success:', userState); // { type: 'Success', payload: {...} }

  // Using selectors
  const userData = userSelectors.selectData(userState);
  const isLoading = userSelectors.selectIsLoading(userState);
  console.log('User data:', userData);
  console.log('Is loading:', isLoading);

  // Using fold for pattern matching
  const message = foldAsyncData(
    () => 'Not asked yet',
    () => 'Loading user...',
    (user) => `User: ${user.name}`,
    (error) => `Error: ${error}`
  )(userState);
  console.log('Message:', message);

  // Using map to transform data
  const userNameState = mapAsyncData((user) => user.name)(userState);
  console.log('User name state:', userNameState);

  // Simulate failure
  userState = userReducer(userState, userActions.failure('Network error'));
  console.log('After failure:', userState); // { type: 'Failure', error: '...' }
};

export { exampleUsage, userReducer, userActions, userSelectors };
