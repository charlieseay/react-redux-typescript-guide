/**
 * Example usage of RemoteData ADT in a React component
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as RemoteData from '../types/remote-data';

// Example types
interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  users: {
    data: RemoteData.RemoteData<string, User[]>;
  };
}

// Example component using fold pattern
export const UserListWithFold: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    if (RemoteData.isNotAsked(usersRemoteData)) {
      dispatch({ type: 'FETCH_USERS_REQUEST' });
    }
  }, [dispatch, usersRemoteData]);

  return (
    <div className="user-list">
      <h2>Users</h2>
      {RemoteData.fold(usersRemoteData, {
        notAsked: () => <div>Ready to load users</div>,
        loading: () => (
          <div className="loading">
            <span>Loading users...</span>
          </div>
        ),
        success: (users) => (
          <ul className="users">
            {users.length === 0 ? (
              <li>No users found</li>
            ) : (
              users.map((user) => (
                <li key={user.id}>
                  <strong>{user.name}</strong> - {user.email}
                </li>
              ))
            )}
          </ul>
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

// Example component using switch pattern
export const UserListWithSwitch: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    if (RemoteData.isNotAsked(usersRemoteData)) {
      dispatch({ type: 'FETCH_USERS_REQUEST' });
    }
  }, [dispatch, usersRemoteData]);

  const handleRetry = () => {
    dispatch({ type: 'FETCH_USERS_REQUEST' });
  };

  switch (usersRemoteData.type) {
    case 'NOT_ASKED':
      return (
        <div className="user-list">
          <h2>Users</h2>
          <div>Ready to load users</div>
        </div>
      );

    case 'LOADING':
      return (
        <div className="user-list">
          <h2>Users</h2>
          <div className="loading">
            <span>Loading users...</span>
          </div>
        </div>
      );

    case 'SUCCESS':
      return (
        <div className="user-list">
          <h2>Users</h2>
          <ul className="users">
            {usersRemoteData.data.length === 0 ? (
              <li>No users found</li>
            ) : (
              usersRemoteData.data.map((user) => (
                <li key={user.id}>
                  <strong>{user.name}</strong> - {user.email}
                </li>
              ))
            )}
          </ul>
        </div>
      );

    case 'FAILURE':
      return (
        <div className="user-list">
          <h2>Users</h2>
          <div className="error">
            <p>Error loading users: {usersRemoteData.error}</p>
            <button onClick={handleRetry}>Retry</button>
          </div>
        </div>
      );
  }
};

// Example using utility functions
export const UserCount: React.FC = () => {
  const usersRemoteData = useSelector((state: RootState) => state.users.data);

  const userCount = RemoteData.map(usersRemoteData, (users) => users.length);

  return (
    <div>
      Total users:{' '}
      {RemoteData.fold(userCount, {
        notAsked: () => '-',
        loading: () => '...',
        success: (count) => count.toString(),
        failure: () => 'Error',
      })}
    </div>
  );
};

// Example combining multiple remote data sources
interface Post {
  id: number;
  title: string;
  userId: number;
}

interface CombinedState {
  users: {
    data: RemoteData.RemoteData<string, User[]>;
  };
  posts: {
    data: RemoteData.RemoteData<string, Post[]>;
  };
}

export const CombinedDataExample: React.FC = () => {
  const usersRemoteData = useSelector((state: CombinedState) => state.users.data);
  const postsRemoteData = useSelector((state: CombinedState) => state.posts.data);

  const combinedData = RemoteData.combine(usersRemoteData, postsRemoteData);

  return (
    <div>
      {RemoteData.fold(combinedData, {
        notAsked: () => <div>Data not loaded</div>,
        loading: () => <div>Loading data...</div>,
        success: ([users, posts]) => (
          <div>
            <p>Users: {users.length}</p>
            <p>Posts: {posts.length}</p>
          </div>
        ),
        failure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};
