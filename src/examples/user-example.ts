import { RemoteData, success, failure, loading, fold, isSuccess } from '../redux/async-data-adt';

// Example types
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Example: Creating RemoteData instances
const userNotAsked: RemoteData<ApiError, User> = { type: 'NotAsked' };
const userLoading: RemoteData<ApiError, User> = { type: 'Loading' };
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
const displayUser = (remoteData: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'User data not requested',
    () => 'Loading user data...',
    (error) => `Error loading user: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`,
    remoteData
  );
};

// Example: Using type guards
const processUserData = (remoteData: RemoteData<ApiError, User>): void => {
  if (isSuccess(remoteData)) {
    console.log(`Processing user: ${remoteData.data.name}`);
  }
};

// Example: Chaining operations
const getUserNameOrDefault = (remoteData: RemoteData<ApiError, User>): string => {
  return fold(
    () => 'Unknown',
    () => 'Loading...',
    () => 'Error',
    (user) => user.name,
    remoteData
  );
};
