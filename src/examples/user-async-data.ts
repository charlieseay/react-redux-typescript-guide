import { RemoteData, success, failure, loading, notAsked, fold, map, chain } from '../redux/async-data-adt';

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

// Example usage
type UserRemoteData = RemoteData<ApiError, User>;

// Creating instances
const notAskedUser: UserRemoteData = notAsked();
const loadingUser: UserRemoteData = loading();
const failedUser: UserRemoteData = failure({
  code: 'FETCH_ERROR',
  message: 'Failed to fetch user',
});
const successUser: UserRemoteData = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Using fold for pattern matching
const userDisplay = fold(
  () => 'User not asked',
  () => 'User loading...',
  (error) => `User error: ${error.message}`,
  (user) => `User: ${user.name}`
)(successUser);

// Using map to transform data
const userNameRemoteData = map((user: User) => user.name)(successUser);

// Using chain for dependent operations
const fetchUserPosts = (user: User): RemoteData<ApiError, string[]> => {
  if (user.id === 1) {
    return success(['Post 1', 'Post 2']);
  }
  return failure({ code: 'NOT_FOUND', message: 'User not found' });
};

const userPostsRemoteData = chain(fetchUserPosts)(successUser);
