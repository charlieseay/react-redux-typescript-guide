import { AsyncData, success, failure, loading, notAsked, fold } from '../redux/async-data-adt';

// Example: User data modeling
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Example state
type UserAsyncData = AsyncData<User, ApiError>;

// Example: Creating different states
const notAskedState: UserAsyncData = notAsked();
const loadingState: UserAsyncData = loading();
const successState: UserAsyncData = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});
const failureState: UserAsyncData = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});

// Example: Using fold to handle all cases
const renderUserState = (state: UserAsyncData): string => {
  return fold(
    () => 'Not asked yet',
    () => 'Loading user...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error: ${error.message}`,
    state
  );
};

// Example usage
console.log(renderUserState(notAskedState)); // "Not asked yet"
console.log(renderUserState(loadingState)); // "Loading user..."
console.log(renderUserState(successState)); // "User: John Doe (john@example.com)"
console.log(renderUserState(failureState)); // "Error: User not found"
