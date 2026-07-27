import { RemoteData, success, failure, loading, notAsked, fold, map, bind } from '../redux/async-data-adt';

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

type UserRemoteData = RemoteData<ApiError, User>;

// Example usage
const exampleNotAsked: UserRemoteData = notAsked();
const exampleLoading: UserRemoteData = loading();
const exampleSuccess: UserRemoteData = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});
const exampleFailure: UserRemoteData = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});

// Example: Pattern matching
const displayUser = (userData: UserRemoteData): string =>
  fold(
    () => 'User data not requested',
    () => 'Loading user...',
    (error) => `Error loading user: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`
  )(userData);

// Example: Mapping
const getUserName = (userData: UserRemoteData): RemoteData<ApiError, string> =>
  map((user) => user.name)(userData);

// Example: Chaining operations
const fetchUserThenFetchPosts = (
  userId: number
): RemoteData<ApiError, { user: User; postCount: number }> => {
  const userResult: UserRemoteData = exampleSuccess;

  return bind((user) => {
    // Simulate fetching posts
    if (user.id === 1) {
      return success({ user, postCount: 5 });
    }
    return failure({ code: 'POSTS_NOT_FOUND', message: 'Posts not found' });
  })(userResult);
};

export { displayUser, getUserName, fetchUserThenFetchPosts };
