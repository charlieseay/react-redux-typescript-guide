import { RemoteData, success, failure, loading, notAsked, fold, map, flatMap } from '../redux/async-data-adt';

// Example types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: number;
  message: string;
}

// Example: Creating RemoteData instances
export const userNotAsked: RemoteData<ApiError, User> = notAsked();
export const userLoading: RemoteData<ApiError, User> = loading();
export const userSuccess: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});
export const userFailure: RemoteData<ApiError, User> = failure({
  code: 404,
  message: 'User not found',
});

// Example: Using fold for pattern matching
export const getUserDisplayText = (remoteData: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'Please load user data',
    () => 'Loading user...',
    (error) => `Error: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`
  )(remoteData);
};

// Example: Using map to transform data
export const getUserNameRemoteData = (remoteData: RemoteData<ApiError, User>): RemoteData<ApiError, string> => {
  return map((user) => user.name)(remoteData);
};

// Example: Using flatMap for chaining async operations
export const fetchUserWithPosts = (
  userRemoteData: RemoteData<ApiError, User>
): RemoteData<ApiError, { user: User; postCount: number }> => {
  return flatMap((user) => {
    // Simulated async operation
    if (user.id > 0) {
      return success({
        user,
        postCount: 5,
      });
    }
    return failure({
      code: 400,
      message: 'Invalid user ID',
    });
  })(userRemoteData);
};
