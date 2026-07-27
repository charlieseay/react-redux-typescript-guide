import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, User, AppError } from '../redux/store';
import { createAsyncThunk } from '../redux/async-data-thunk';
import {
  fold,
  isLoading,
  isFailure,
  isSuccess,
  getOrElse,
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

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const remoteData = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch(createAsyncThunk(fetchUsers, errorHandler) as any);
  }, [dispatch]);

  return (
    <div className="user-list">
      {fold(
        () => <p>Click to load users</p>,
        () => <p>Loading users...</p>,
        (error: AppError) => (
          <div className="error">
            <p>Error: {error.message}</p>
            <p>Code: {error.code}</p>
          </div>
        ),
        (users: User[]) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
          </ul>
        )
      )(remoteData)}
    </div>
  );
};
