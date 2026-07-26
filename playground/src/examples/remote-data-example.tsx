import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold } from '../types/remote-data';

// Example types
interface User {
  id: string;
  name: string;
  email: string;
}

interface RootState {
  users: {
    data: import('../types/remote-data').RemoteData<string, User[]>;
  };
}

// Example component using RemoteData with fold pattern
export const UsersListWithFold: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    // Dispatch fetch action on mount
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  return (
    <div className="users-container">
      <h2>Users List (Fold Pattern)</h2>
      {fold(users, {
        notAsked: () => (
          <div className="info">
            <p>Click the button to load users</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Load Users
            </button>
          </div>
        ),
        loading: () => (
          <div className="loading">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        success: (data) => (
          <div className="success">
            <p>Loaded {data.length} users</p>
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
        failure: (error) => (
          <div className="error">
            <p>Error loading users: {error}</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Retry
            </button>
          </div>
        ),
      })}
    </div>
  );
};

// Example component using RemoteData with type guards
export const UsersListWithGuards: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const handleLoadUsers = () => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  };

  if (users.type === 'NOT_ASKED') {
    return (
      <div className="users-container">
        <h2>Users List (Type Guards Pattern)</h2>
        <div className="info">
          <p>Click the button to load users</p>
          <button onClick={handleLoadUsers}>Load Users</button>
        </div>
      </div>
    );
  }

  if (users.type === 'LOADING') {
    return (
      <div className="users-container">
        <h2>Users List (Type Guards Pattern)</h2>
        <div className="loading">
          <div className="spinner" />
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  if (users.type === 'FAILURE') {
    return (
      <div className="users-container">
        <h2>Users List (Type Guards Pattern)</h2>
        <div className="error">
          <p>Error loading users: {users.error}</p>
          <button onClick={handleLoadUsers}>Retry</button>
        </div>
      </div>
    );
  }

  // TypeScript knows users.type === 'SUCCESS' here
  return (
    <div className="users-container">
      <h2>Users List (Type Guards Pattern)</h2>
      <div className="success">
        <p>Loaded {users.data.length} users</p>
        <ul className="users-list">
          {users.data.map((user) => (
            <li key={user.id} className="user-item">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </li>
          ))}
        </ul>
        <button onClick={handleLoadUsers}>Refresh</button>
      </div>
    </div>
  );
};

export default UsersListWithFold;
