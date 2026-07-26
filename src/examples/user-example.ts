import { RemoteData, success, failure, loading, notAsked, fold, map, flatMap } from '../redux/async-data-adt';

// Example domain types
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
export const userNotAsked: RemoteData<ApiError, User> = notAsked();
export const userLoading: RemoteData<ApiError, User> = loading();
export const userFailure: RemoteData<ApiError, User> = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});
export const userSuccess: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example: Using fold for pattern matching
export const getUserDisplayName = (remoteUser: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'Not loaded',
    () => 'Loading user...',
    (error) => `Error: ${error.message}`,
    (user) => user.name
  )(remoteUser);
};

// Example: Using map to transform data
export const getUserEmail = (remoteUser: RemoteData<ApiError, User>): RemoteData<ApiError, string> => {
  return map((user) => user.email)(remoteUser);
};

// Example: Using flatMap for chaining operations
export const fetchUserAndPosts = (
  remoteUser: RemoteData<ApiError, User>
): RemoteData<ApiError, { user: User; postCount: number }> => {
  return flatMap((user) => {
    // Simulate fetching posts
    return success({ user, postCount: 5 });
  })(remoteUser);
};
