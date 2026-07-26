import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  AsyncData,
  isLoading,
  isSuccess,
  isFailure,
  isNotAsked,
  fold,
} from '../redux/async-data-adt';
import { createAsyncDataThunk } from '../redux/async-data-thunk';
import { asyncDataActions } from '../redux/async-data-reducer';
import { RootState, AppDispatch } from '../redux/store';

interface User {
  id: number;
  name: string;
  email: string;
}

const fetchUsersThunk = createAsyncDataThunk<User[], string>({
  request: async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
  onSuccess: (data) => {
    console.log('Users loaded successfully:', data);
  },
  onFailure: (error) => {
    console.error('Failed to load users:', error);
  },
});

export const AsyncDataExample: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const usersData = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(fetchUsersThunk as any);
  }, [dispatch]);

  const renderContent = fold<User[], string, React.ReactNode>(
    () => <div className="info">Click load to fetch users</div>,
    () => <div className="loading">Loading users...</div>,
    (users) => (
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
    (error) => <div className="error">Error: {error}</div>,
    usersData
  );

  return (
    <div className="async-data-example">
      <h1>Async Data with ADT</h1>
      {renderContent}
      <div className="controls">
        <button
          onClick={() => dispatch(fetchUsersThunk as any)}
          disabled={isLoading(usersData)}
        >
          {isLoading(usersData) ? 'Loading...' : 'Load Users'}
        </button>
        <button onClick={() => dispatch(asyncDataActions.reset())}>
          Reset
        </button>
      </div>
    </div>
  );
};
