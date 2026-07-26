import { AsyncData, success, failure, loading, notAsked, fold } from '../redux/async-data-adt';
import { createAsyncDataActions, createAsyncDataReducer } from '../redux/async-data-reducer';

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

// Example: Create actions for user fetching
const userActions = createAsyncDataActions<User, UserNotFoundError>('FETCH_USER');

// Example: Create reducer for user data
const userReducer = createAsyncDataReducer<User, UserNotFoundError>(notAsked());

// Example: Usage in a component or selector
const renderUserData = (userData: AsyncData<User, UserNotFoundError>): string => {
  return fold(
    () => 'User data not requested yet',
    () => 'Fetching user data...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Failed to load user: ${error.message}`
  )(userData);
};

// Example: Simulating async operations
const mockUserData: AsyncData<User, UserNotFoundError> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

const mockUserError: AsyncData<User, UserNotFoundError> = failure(
  new UserNotFoundError(1)
);

const mockUserLoading: AsyncData<User, UserNotFoundError> = loading();

console.log('Success case:', renderUserData(mockUserData));
console.log('Error case:', renderUserData(mockUserError));
console.log('Loading case:', renderUserData(mockUserLoading));
