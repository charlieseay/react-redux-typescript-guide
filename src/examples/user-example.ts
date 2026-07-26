import { AsyncData, asyncData, isSuccess, isFailure, fold } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncThunk } from '../redux/async-data-thunk';

// Example: User data
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: string;
  message: string;
}

// Example reducer
export const userReducer = createAsyncDataReducer<User, ApiError>(
  asyncData.notAsked()
);

// Example actions
export const userActions = createAsyncDataActions<User, ApiError>();

// Example async thunk
const fetchUserFromApi = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

export const fetchUser = (userId: number) =>
  createAsyncThunk<User, ApiError>(
    () => fetchUserFromApi(userId),
    (user) => console.log('User loaded:', user),
    (error) => console.error('Failed to load user:', error)
  );

// Example usage with fold
export const renderUserData = (userData: AsyncData<User, ApiError>): string => {
  return fold(
    () => 'User data not requested',
    () => 'Loading user...',
    (user) => `User: ${user.name} (${user.email})`,
    (error) => `Error loading user: ${error.message}`
  )(userData);
};

// Example usage with pattern matching
export const handleUserData = (userData: AsyncData<User, ApiError>): void => {
  if (isSuccess(userData)) {
    console.log('User loaded successfully:', userData.data);
  } else if (isFailure(userData)) {
    console.error('Failed to load user:', userData.error);
  }
};
