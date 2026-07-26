import { createAsyncDataThunk, AsyncDataThunk } from '../redux/async-data-thunks';
import { User, ApiError } from './user-example';

// Mock API function
const fetchUserFromApi = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Error handler
const handleApiError = (error: unknown): ApiError => {
  if (error instanceof Error) {
    return {
      code: 'API_ERROR',
      message: error.message,
    };
  }
  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred',
  };
};

// Create thunk for fetching user
export const fetchUserThunk = (userId: number): AsyncDataThunk<ApiError, User> =>
  createAsyncDataThunk(
    () => fetchUserFromApi(userId),
    handleApiError
  );
