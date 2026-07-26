/**
 * Example usage of RemoteData ADT with React and Redux
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold, isLoading, isSuccess } from '../types/remote-data';

// Types
interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  users: import('../types/remote-data').RemoteData<string, User[]>;
}

// Component using fold pattern
export const UsersListWithFold: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users);

  useEffect(() => {
    // Dispatch fetch action on mount
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  return (
    <div className="users-list">
      <h1>Users</h1>
      {fold(users, {
        onNotAsked: () => (
          <div className="empty-state">
            <p>Click the button to load users</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Load Users
            </button>
          </div>
        ),
        onLoading: () => (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        onSuccess: (data) => (
          <div className="success-state">
            <p>Found {data.length} users</p>
            <ul className="users-list">
              {data.map((user) => (
                <li key={user.id} className="user-item">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Refresh
            </button>
          </div>
        ),
        onFailure: (error) => (
          <div className="error-state">
            <p className="error-message">Error: {error}</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Retry
            </button>
          </div>
        ),
      })}
    </div>
  );
};

// Component using switch statement
export const UsersListWithSwitch: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  };

  switch (users.type) {
    case 'NotAsked':
      return (
        <div className="users-list">
          <h1>Users</h1>
          <div className="empty-state">
            <p>Click the button to load users</p>
            <button onClick={handleRefresh}>Load Users</button>
          </div>
        </div>
      );

    case 'Loading':
      return (
        <div className="users-list">
          <h1>Users</h1>
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        </div>
      );

    case 'Success':
      return (
        <div className="users-list">
          <h1>Users</h1>
          <div className="success-state">
            <p>Found {users.data.length} users</p>
            <ul className="users-list">
              {users.data.map((user) => (
                <li key={user.id} className="user-item">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </li>
              ))}
            </ul>
            <button onClick={handleRefresh}>Refresh</button>
          </div>
        </div>
      );

    case 'Failure':
      return (
        <div className="users-list">
          <h1>Users</h1>
          <div className="error-state">
            <p className="error-message">Error: {users.error}</p>
            <button onClick={handleRefresh}>Retry</button>
          </div>
        </div>
      );
  }
};

// Component using helper functions
export const UsersListWithHelpers: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  };

  return (
    <div className="users-list">
      <h1>Users</h1>
      
      {isLoading(users) && (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading users...</p>
        </div>
      )}

      {isSuccess(users) && (
        <div className="success-state">
          <p>Found {users.data.length} users</p>
          <ul className="users-list">
            {users.data.map((user) => (
              <li key={user.id} className="user-item">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </li>
            ))}
          </ul>
          <button onClick={handleRefresh}>Refresh</button>
        </div>
      )}
    </div>
  );
};
