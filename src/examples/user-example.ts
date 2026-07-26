import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer } from '../redux/async-data-reducer';
import { createAsyncThunk, createAsyncActions } from '../redux/async-data-thunk';

// Example: User data
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Initial state
const initialState: AsyncData<User, ApiError> = { type: 'NotAsked' };

// Reducer
export const userReducer = createAsyncDataReducer<User, ApiError>(initialState);

// Actions
export const userActions = createAsyncActions<User, ApiError>('FETCH_USER');

// Mock API call
const fetchUserFromApi = async (userId: number): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: 'John Doe',
          email: 'john@example.com',
        });
      } else {
        reject({
          code: 'INVALID_ID',
          message: 'User ID must be greater than 0',
        });
      }
    }, 1000);
  });
};

// Thunk
export const fetchUser = (userId: number) =>
  createAsyncThunk<User, ApiError>(
    userActions.request,
    userActions.success,
    userActions.failure,
    () => fetchUserFromApi(userId)
  );
