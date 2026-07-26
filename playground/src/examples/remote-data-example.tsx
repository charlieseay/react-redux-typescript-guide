import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold } from '../types/remote-data';

/**
 * Example demonstrating RemoteData ADT usage in a React component
 */

interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  users: {
    users: import('../types/remote-data').RemoteData<string, User[]>;
  };
}

export const UserListExample: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    // Dispatch fetch action on mount
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  };

  return (
    <div className="user-list">
      <h2>Users</h2>
      <button onClick={handleRefresh}>Refresh</button>
      
      {fold(users, {
        notAsked: () => (
          <div className="empty-state">
            <p>Click fetch to load users</p>
          </div>
        ),
        loading: () => (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        failure: (error) => (
          <div className="error-state">
            <p className="error-message">Error: {error}</p>
            <button onClick={handleRefresh}>Try Again</button>
          </div>
        ),
        success: (data) => (
          <div className="success-state">
            <p className="count">Found {data.length} users</p>
            <ul className="user-list">
              {data.map((user) => (
                <li key={user.id} className="user-item">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </li>
              ))}
            </ul>
          </div>
        ),
      })}
    </div>
  );
};

/**
 * Alternative implementation using switch statement
 */
export const UserListSwitchExample: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  }, [dispatch]);

  const renderContent = () => {
    switch (users.type) {
      case 'NotAsked':
        return <div>Click fetch to load users</div>;
      
      case 'Loading':
        return <div>Loading users...</div>;
      
      case 'Failure':
        return (
          <div>
            <p>Error: {users.error}</p>
            <button onClick={() => dispatch({ type: 'FETCH_USERS_REQUEST' })}>
              Try Again
            </button>
          </div>
        );
      
      case 'Success':
        return (
          <ul>
            {users.data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div>
      <h2>Users</h2>
      {renderContent()}
    </div>
  );
};
