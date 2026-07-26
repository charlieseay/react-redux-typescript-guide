import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { createAsyncThunk } from '../redux/async-data-thunk';
import { AsyncDataComponent } from '../components/AsyncDataComponent';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Simulated API call
const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

const errorHandler = (error: unknown): ApiError => {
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

export const UserExample: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch<AppDispatch>();
  const asyncData = useSelector((state: RootState) => state.asyncData.data);

  useEffect(() => {
    const thunk = createAsyncThunk(
      () => fetchUser(userId),
      errorHandler
    );
    dispatch(thunk as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<User, ApiError>
      data={asyncData}
      onNotAsked={() => <p>Click to load user data</p>}
      onLoading={() => <p>Loading user...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      )}
      onFailure={(error) => (
        <div>
          <p>Error: {error.message}</p>
          <p>Code: {error.code}</p>
        </div>
      )}
    />
  );
};
