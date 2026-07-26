import { AsyncData, success, failure, loading, notAsked, fold, map, chain } from '../redux/async-data-adt';

// Example: User data type
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Example 1: Basic usage
const userAsyncData: AsyncData<User, ApiError> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example 2: Pattern matching with fold
const displayUser = (asyncData: AsyncData<User, ApiError>): string =>
  fold(
    () => 'No user data',
    () => 'Loading user...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error loading user: ${error.message}`
  )(asyncData);

console.log(displayUser(userAsyncData));

// Example 3: Mapping over async data
const userNameAsyncData = map((user: User) => user.name)(userAsyncData);
console.log(userNameAsyncData);

// Example 4: Chaining async operations
const fetchUserProfile = (userId: number): AsyncData<User, ApiError> =>
  success({
    id: userId,
    name: 'Jane Doe',
    email: 'jane@example.com',
  });

const chainedAsyncData = chain(fetchUserProfile)(userAsyncData);
console.log(chainedAsyncData);

// Example 5: Error handling
const errorAsyncData: AsyncData<User, ApiError> = failure({
  code: 'USER_NOT_FOUND',
  message: 'The requested user does not exist',
});

console.log(displayUser(errorAsyncData));
