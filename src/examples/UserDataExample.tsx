import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { createAsyncThunk } from '../redux/async-data-thunk';
import { createAsyncDataReducer } from '../redux/async-data-reducer';
import { notAsked } from '../redux/async-data-adt';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AppError {
  code: string;
  message: string;
}

// Mock API call
const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

// Error handler
const handleError = (error: unknown): AppError => {
  if (error instanceof Error) {
    return {
      code: 'FETCH_ERROR',
      message: error.message,
    };
  }
  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unknown error occurred',
  };
};

// Thunk
const fetchUserThunk = (userId: number) =>
  createAsyncThunk<User, AppError>(() => fetchUser(userId), handleError);

// Reducer
const userReducer = createAsyncDataReducer<User, AppError>(notAsked());

// Component
interface UserDataExampleProps {
  userId: number;
}

export const UserDataExample: React.FC<UserDataExampleProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user);

  useEffect(() => {
    dispatch(fetchUserThunk(userId) as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<User, AppError>
      asyncData={userData}
      onNotAsked={() => <p>Click to load user data</p>}
      onLoading={() => <p>Loading user...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
      onFailure={(error) => (
        <div style={{ color: 'red' }}>
          <p>Error ({error.code}): {error.message}</p>
        </div>
      )}
    />
  );
};
