import { RemoteData, success, failure, loading, notAsked, fold, map, chain } from '../redux/async-data-adt';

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
const userSuccess: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});
const userFailure: RemoteData<ApiError, User> = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});

// Example: Using fold for pattern matching
const displayUser = (userData: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'User data not requested',
    () => 'Loading user...',
    (error) => `Error loading user: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`
  )(userData);
};

// Example: Using map to transform data
const getUserName = (userData: RemoteData<ApiError, User>): RemoteData<ApiError, string> => {
  return map((user) => user.name)(userData);
};

// Example: Using chain for dependent operations
const fetchUserPosts = (userId: number): Promise<string[]> => {
  return Promise.resolve([`Post 1 by user ${userId}`, `Post 2 by user ${userId}`]);
};

const getUserWithPosts = (
  userData: RemoteData<ApiError, User>
): RemoteData<ApiError, { user: User; posts: string[] }> => {
  return chain((user) => {
    // In a real scenario, this would be async
    return success({ user, posts: [`Post 1 by ${user.name}`, `Post 2 by ${user.name}`] });
  })(userData);
};

// Example usage
console.log('Display user (not asked):', displayUser(userNotAsked));
console.log('Display user (loading):', displayUser(userLoading));
console.log('Display user (success):', displayUser(userSuccess));
console.log('Display user (failure):', displayUser(userFailure));

console.log('Get user name:', getUserName(userSuccess));
console.log('Get user with posts:', getUserWithPosts(userSuccess));
