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
export const userFailure: RemoteData<ApiError, User> = failure({ code: 404, message: 'User not found' });
export const userSuccess: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example: Using fold for pattern matching
export const getUserDisplayText = (remoteData: RemoteData<ApiError, User>): string =>
  fold(
    () => 'No user data loaded',
    () => 'Loading user...',
    (error) => `Error loading user: ${error.message} (${error.code})`,
    (user) => `User: ${user.name} (${user.email})`
  )(remoteData);

// Example: Using map to transform data
export const getUserName = (remoteData: RemoteData<ApiError, User>): RemoteData<ApiError, string> =>
  map((user) => user.name)(remoteData);

// Example: Using flatMap for chaining operations
export const fetchUserAndPosts = (
  remoteUser: RemoteData<ApiError, User>
): RemoteData<ApiError, { user: User; postCount: number }> =>
  flatMap((user) =>
    success({
      user,
      postCount: 5, // Mock data
    })
  )(remoteUser);
