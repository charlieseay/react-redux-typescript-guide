import { RemoteData, success, failure, loading, fold, map, flatMap } from '../redux/async-data-adt';

// Example: User data type
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: number;
  message: string;
}

// Example: Async data for user
export type UserRemoteData = RemoteData<ApiError, User>;

// Example: Fetching user data
export const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Example: Error handler
export const handleApiError = (error: unknown): ApiError => {
  if (error instanceof Error) {
    return {
      code: 500,
      message: error.message,
    };
  }
  return {
    code: 500,
    message: 'Unknown error occurred',
  };
};

// Example: Transforming user data
export const getUserDisplayName = (user: User): string => `${user.name} (${user.email})`;

// Example: Using map to transform user data
export const userDisplayNameRemoteData = (userData: UserRemoteData): RemoteData<ApiError, string> =>
  map(getUserDisplayName)(userData);

// Example: Chaining async operations
export const fetchUserWithPosts = async (userId: number): Promise<{ user: User; postCount: number }> => {
  const user = await fetchUser(userId);
  const postsResponse = await fetch(`/api/users/${userId}/posts`);
  if (!postsResponse.ok) {
    throw new Error('Failed to fetch posts');
  }
  const posts = await postsResponse.json();
  return { user, postCount: posts.length };
};

// Example: Using fold for pattern matching
export const getUserMessage = (userData: UserRemoteData): string =>
  fold(
    () => 'Please load user data',
    () => 'Loading user data...',
    (error: ApiError) => `Error loading user: ${error.message}`,
    (user: User) => `Welcome, ${user.name}!`
  )(userData);
