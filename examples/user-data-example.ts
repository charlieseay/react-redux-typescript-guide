import { AsyncData, success, failure, loading, notAsked, fold } from '../src/redux/async-data-adt';
import {
  AsyncDataState,
  createAsyncDataReducer,
  AsyncDataActionType,
} from '../src/redux/async-data-reducer';

// Example: User data type
interface User {
  id: number;
  name: string;
  email: string;
}

class UserNotFoundError extends Error {
  constructor(userId: number) {
    super(`User with id ${userId} not found`);
    this.name = 'UserNotFoundError';
  }
}

// Example: Create a reducer for user data
const userReducer = createAsyncDataReducer<User, UserNotFoundError>();

// Example: Initial state
const initialState: AsyncDataState<User, UserNotFoundError> = {
  data: notAsked(),
};

// Example: Usage in reducer
const exampleState1 = userReducer(initialState, {
  type: AsyncDataActionType.REQUEST,
});

const exampleState2 = userReducer(exampleState1, {
  type: AsyncDataActionType.SUCCESS,
  payload: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  },
});

const exampleState3 = userReducer(exampleState2, {
  type: AsyncDataActionType.FAILURE,
  payload: new UserNotFoundError(1),
});

// Example: Using fold to handle all cases
const renderUserData = (state: AsyncDataState<User, UserNotFoundError>): string => {
  return fold(
    () => 'No user data requested yet',
    () => 'Loading user data...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error: ${error.message}`,
    state.data
  );
};

console.log('State 1:', renderUserData(exampleState1));
console.log('State 2:', renderUserData(exampleState2));
console.log('State 3:', renderUserData(exampleState3));
