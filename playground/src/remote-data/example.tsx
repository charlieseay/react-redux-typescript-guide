import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  RemoteData,
  fold,
  isLoading,
  isSuccess,
  isFailure,
  map,
  getOrElse,
} from './index';

// Types
interface User {
  id: number;
  name: string;
  email: string;
}

interface AppState {
  users: RemoteData<string, User[]>;
  currentUser: RemoteData<string, User>;
}

// Example Component using fold pattern
export const UserListWithFold: React.FC = () => {
  const users = useSelector((state: AppState) => state.users);

  return (
    <div>
      {fold(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => (
          <div className="spinner">
            <span>Loading users...</span>
          </div>
        ),
        success: (data) => (
          <ul className="user-list">
            {data.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
          </ul>
        ),
        failure: (error) => (
          <div className="error">
            <span>Error: {error}</span>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ),
      })}
    </div>
  );
};

// Example Component using type guards
export const UserProfile: React.FC<{ userId: number }> = ({ userId }) => {
  const currentUser = useSelector((state: AppState) => state.currentUser);

  if (isLoading(currentUser)) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Loading user profile...</p>
      </div>
    );
  }

  if (isFailure(currentUser)) {
    return (
      <div className="error-container">
        <h2>Failed to load user</h2>
        <p>{currentUser.error}</p>
      </div>
    );
  }

  if (isSuccess(currentUser)) {
    const { data: user } = currentUser;
    return (
      <div className="user-profile">
        <h1>{user.name}</h1>
        <div className="user-details">
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>ID:</strong> {user.id}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <p>No user data available</p>
    </div>
  );
};

// Example Component using utility functions
export const UserCount: React.FC = () => {
  const users = useSelector((state: AppState) => state.users);

  // Transform the data using map
  const userCount = map(users, (data) => data.length);

  // Get value or default
  const count = getOrElse(userCount, 0);

  return (
    <div className="user-count">
      <h3>Total Users: {count}</h3>
      {isLoading(users) && <span className="badge">Updating...</span>}
    </div>
  );
};

// Example of combining multiple remote data sources
export const CombinedData: React.FC = () => {
  const users = useSelector((state: AppState) => state.users);
  const currentUser = useSelector((state: AppState) => state.currentUser);

  // Show loading if any data is loading
  if (isLoading(users) || isLoading(currentUser)) {
    return <div>Loading...</div>;
  }

  // Show error if any data has error
  if (isFailure(users)) {
    return <div>Error loading users: {users.error}</div>;
  }
  if (isFailure(currentUser)) {
    return <div>Error loading current user: {currentUser.error}</div>;
  }

  // Show data only when both are successful
  if (isSuccess(users) && isSuccess(currentUser)) {
    return (
      <div>
        <h2>Current User: {currentUser.data.name}</h2>
        <h3>All Users ({users.data.length}):</h3>
        <ul>
          {users.data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    );
  }

  return <div>No data available</div>;
};
