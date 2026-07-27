import { createAsyncThunk } from '@reduxjs/toolkit';
import { createAsyncDataSlice } from '../redux/async-data-slice';
import { AsyncData, success, failure } from '../redux/async-data-adt';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UserError {
  code: string;
  message: string;
}

// Simulate API call
const fetchUserAPI = async (userId: number): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: 'John Doe',
          email: 'john@example.com',
        });
      } else {
        reject(new Error('Invalid user ID'));
      }
    }, 1000);
  });
};

// Create async thunk
export const fetchUser = createAsyncThunk<User, number, { rejectValue: UserError }>(
  'user/fetchUser',
  async (userId: number, { rejectWithValue }) => {
    try {
      return await fetchUserAPI(userId);
    } catch (error) {
      return rejectWithValue({
        code: 'FETCH_ERROR',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
);

// Create slice
export const userSlice = createAsyncDataSlice<User, UserError>('user', fetchUser);

export const { reset } = userSlice.actions;
export default userSlice.reducer;
