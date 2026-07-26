import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, User, ApiError } from '../redux/store';
import { createAsyncDataThunk } from '../redux/async-data-thunk';
import {
  fold,
  isLoading,
  isFailure,
  isSuccess,
  getError,
  getOrElse,
} from '../redux/async-data-adt';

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
  const remoteUsers = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch(fetchUsers);
  }, [dispatch]);

  return (
    <div className="user-list">
      {fold(
        () => <div>Click to load users</div>,
        () => <div className="loading">Loading users...</div>,
        (error: ApiError) => (
          <div className="error">
            <p>Error loading users: {error.message}</p>
            <p>Code: {error.code}</p>
          </div>
        ),
        (users: User[]) => (
          <div className="success">
            <h2>Users ({users.length})</h2>
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  <strong>{user.name}</strong> - {user.email}
                </li>
              ))}
            </ul>
          </div>
        ),
        remoteUsers
      )}
    </div>
  );
};
