import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataView } from '../components/AsyncDataView';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Mock API call
const fetchUserFromApi = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  return response.json();
};

const errorHandler = (error: unknown): ApiError => {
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

export const UserDetailComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.data);

  useEffect(() => {
    const thunk = createAsyncDataThunk<ApiError, User>(
      () => fetchUserFromApi(userId),
      errorHandler
    );
    dispatch(thunk as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataView<ApiError, User>
      remoteData={userData}
      onLoading={() => <div className="spinner">Loading user...</div>}
      onFailure={(error) => (
        <div className="error">
          <h3>Error: {error.code}</h3>
          <p>{error.message}</p>
        </div>
      )}
      onSuccess={(user) => (
        <div className="user-card">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
    />
  );
};
