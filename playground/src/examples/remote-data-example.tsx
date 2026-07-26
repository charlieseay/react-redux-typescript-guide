import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  RemoteData,
  fold,
  isSuccess,
  isLoading,
  isFailure,
} from '../types/remote-data';

// Example types
interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  users: RemoteData<string, User[]>;
}

// Example component using fold pattern
export const UserListWithFold: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users);

  useEffect(() => {
    // Dispatch fetch action on mount
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  return (
    <div className="user-list">
      <h2>Users</h2>
      {fold(usersRemoteData, {
        notAsked: () => (
          <div className="empty-state">
            <p>Click the button to load users</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Load Users
            </button>
          </div>
        ),
        loading: () => (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        success: (users) => (
          <div className="success-state">
            {users.length === 0 ? (
              <p>No users found</p>
            ) : (
              <ul className="user-list">
                {users.map((user) => (
                  <li key={user.id} className="user-item">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </li>
                ))}
              </ul>
            )}
            <button
              onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
              className="refresh-button"
            >
              Refresh
            </button>
          </div>
        ),
        failure: (error) => (
          <div className="error-state">
            <p className="error-message">Error: {error}</p>
            <button
              onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
              className="retry-button"
            >
              Retry
            </button>
          </div>
        ),
      })}
    </div>
  );
};

// Example component using switch statement
export const UserListWithSwitch: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const renderContent = () => {
    switch (usersRemoteData.type) {
      case 'NOT_ASKED':
        return (
          <div className="empty-state">
            <p>Click the button to load users</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Load Users
            </button>
          </div>
        );

      case 'LOADING':
        return (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        );

      case 'SUCCESS':
        return (
          <div className="success-state">
            {usersRemoteData.data.length === 0 ? (
              <p>No users found</p>
            ) : (
              <ul className="user-list">
                {usersRemoteData.data.map((user) => (
                  <li key={user.id} className="user-item">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </li>
                ))}
              </ul>
            )}
            <button
              onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
              className="refresh-button"
            >
              Refresh
            </button>
          </div>
        );

      case 'FAILURE':
        return (
          <div className="error-state">
            <p className="error-message">Error: {usersRemoteData.error}</p>
            <button
              onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
              className="retry-button"
            >
              Retry
            </button>
          </div>
        );
    }
  };

  return (
    <div className="user-list">
      <h2>Users</h2>
      {renderContent()}
    </div>
  );
};

// Example component using type guards
export const UserListWithTypeGuards: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  if (isLoading(usersRemoteData)) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>Loading users...</p>
      </div>
    );
  }

  if (isFailure(usersRemoteData)) {
    return (
      <div className="error-state">
        <p className="error-message">Error: {usersRemoteData.error}</p>
        <button
          onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
          className="retry-button"
        >
          Retry
        </button>
      </div>
    );
  }

  if (isSuccess(usersRemoteData)) {
    return (
      <div className="success-state">
        {usersRemoteData.data.length === 0 ? (
          <p>No users found</p>
        ) : (
          <ul className="user-list">
            {usersRemoteData.data.map((user) => (
              <li key={user.id} className="user-item">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </li>
            ))}
          </ul>
        )}
        <button
          onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}
          className="refresh-button"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <p>Click the button to load users</p>
      <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
        Load Users
      </button>
    </div>
  );
};
