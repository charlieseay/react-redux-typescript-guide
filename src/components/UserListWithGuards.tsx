import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, User, ApiError } from '../redux/store';
import { createAsyncDataThunk } from '../redux/async-data-thunk';
import {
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

export const UserListWithGuards: React.FC = () => {
  const dispatch = useDispatch();
  const remoteUsers = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch(fetchUsers);
  }, [dispatch]);

  if (isLoading(remoteUsers)) {
    return <div className="loading">Loading users...</div>;
  }

  if (isFailure(remoteUsers)) {
    const error = getError(remoteUsers);
    return (
      <div className="error">
        <p>Error loading users: {error?.message}</p>
        <p>Code: {error?.code}</p>
      </div>
    );
  }

  if (isSuccess(remoteUsers)) {
    const users = getOrElse([], remoteUsers);
    return (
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
    );
  }

  return <div>Click to load users</div>;
};
