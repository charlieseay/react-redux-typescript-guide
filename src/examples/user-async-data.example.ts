import { RemoteData, success, failure, loading, notAsked, fold, map } from '../redux/async-data-adt';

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

// Example: Creating RemoteData instances
const userNotAsked: RemoteData<ApiError, User> = notAsked();
const userLoading: RemoteData<ApiError, User> = loading();
const userFailure: RemoteData<ApiError, User> = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});
const userSuccess: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example: Using fold for pattern matching
const renderUser = (userData: RemoteData<ApiError, User>): string =>
  fold(
    () => 'Not asked',
    () => 'Loading...',
    (error) => `Error: ${error.message}`,
    (user) => `User: ${user.name}`
  )(userData);

console.log(renderUser(userSuccess)); // Output: User: John Doe
console.log(renderUser(userLoading)); // Output: Loading...
console.log(renderUser(userFailure)); // Output: Error: User not found

// Example: Using map to transform data
const getUserDisplayName = (userData: RemoteData<ApiError, User>) =>
  map((user) => `${user.name} (${user.email})` as const)(userData);

const displayName = getUserDisplayName(userSuccess);
console.log(displayName); // { type: 'Success', data: 'John Doe (john@example.com)' }
