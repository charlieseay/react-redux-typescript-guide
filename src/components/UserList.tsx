import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import { createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';
import { fold, isLoading, isFailure, isSuccess } from '../redux/async-data-adt';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  message: string;
  code: number;
}

const userActions = createAsyncDataActions<ApiError, User[]>();

const fetchUsers = createAsyncDataThunk<ApiError, User[]>(
  async () => {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
  (error) => ({
    message: error instanceof Error ? error.message : 'Unknown error',
    code: 500,
  })
);

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const remoteData = useSelector((state: AppState) => state.users.data);

  useEffect(() => {
    dispatch(fetchUsers);
  }, [dispatch]);

  return (
    <div className="user-list">
      {fold<ApiError, User[], React.ReactNode>(
        () => <div>Click to load users</div>,
        () => <div>Loading users...</div>,
        (error) => <div className="error">Error: {error.message}</div>,
        (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> ({user.email})
              </li>
            ))}
          </ul>
        )
      )(remoteData)}
    </div>
  );
};
