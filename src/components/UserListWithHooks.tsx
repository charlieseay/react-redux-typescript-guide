import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, User, AppError } from '../redux/store';
import { createAsyncThunk } from '../redux/async-data-thunk';
import {
  isLoading,
  isFailure,
  isSuccess,
  getOrElse,
  getErrorOrElse,
} from '../redux/async-data-adt';

const fetchUsers = (): Promise<User[]> =>
  fetch('/api/users')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      throw error;
    });

const errorHandler = (error: unknown): AppError => {
  if (error instanceof Error) {
    return { code: 'FETCH_ERROR', message: error.message };
  }
  return { code: 'UNKNOWN_ERROR', message: 'An unknown error occurred' };
};

export const UserListWithHooks: React.FC = () => {
  const dispatch = useDispatch();
  const remoteData = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch(createAsyncThunk(fetchUsers, errorHandler) as any);
  }, [dispatch]);

  if (isLoading(remoteData)) {
    return <p>Loading users...</p>;
  }

  if (isFailure(remoteData)) {
    return (
      <div className="error">
        <p>Error: {remoteData.error.message}</p>
        <p>Code: {remoteData.error.code}</p>
      </div>
    );
  }

  if (isSuccess(remoteData)) {
    return (
      <ul>
        {remoteData.data.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    );
  }

  return <p>Click to load users</p>;
};
