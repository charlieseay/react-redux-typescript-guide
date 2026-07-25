import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  RemoteData,
  fold,
  isSuccess,
  isLoading,
  map,
  getOrElse,
} from '../types/remote-data';

// Example types
interface User {
  id: number;
  name: string;
  email: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// Example state
interface AppState {
  users: RemoteData<string, User[]>;
  selectedUser: RemoteData<string, User>;
  posts: RemoteData<string, Post[]>;
}

// Example component using fold pattern
export const UsersList: React.FC = () => {
  const usersData = useSelector((state: { app: AppState }) => state.app.users);

  return (
    <div className="users-list">
      <h2>Users</h2>
      {fold(usersData, {
        notAsked: () => (
          <div className="empty-state">
            <p>No users loaded yet</p>
            <button>Load Users</button>
          </div>
        ),
        loading: () => (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        success: (users) => (
          <ul className="users">
            {users.map((user) => (
              <li key={user.id} className="user-item">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </li>
            ))}
          </ul>
        ),
        failure: (error) => (
          <div className="error-state">
            <p className="error-message">Error: {error}</p>
            <button>Retry</button>
          </div>
        ),
      })}
    </div>
  );
};

// Example component using type guards
export const UserProfile: React.FC = () => {
  const userData = useSelector(
    (state: { app: AppState }) => state.app.selectedUser
  );

  if (isLoading(userData)) {
    return <div>Loading user profile...</div>;
  }

  if (isSuccess(userData)) {
    const user = userData.data;
    return (
      <div className="user-profile">
        <h1>{user.name}</h1>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    );
  }

  return <div>No user selected</div>;
};

// Example component using utility functions
export const UserStats: React.FC = () => {
  const usersData = useSelector((state: { app: AppState }) => state.app.users);

  // Using map to transform data
  const userCount = map(usersData, (users) => users.length);

  // Using getOrElse to provide default
  const count = getOrElse(userCount, 0);

  return (
    <div className="user-stats">
      <h3>Total Users: {count}</h3>
    </div>
  );
};

// Example of combining multiple remote data sources
export const UserPostsView: React.FC<{ userId: number }> = ({ userId }) => {
  const usersData = useSelector((state: { app: AppState }) => state.app.users);
  const postsData = useSelector((state: { app: AppState }) => state.app.posts);

  return fold(usersData, {
    notAsked: () => <div>Users not loaded</div>,
    loading: () => <div>Loading users...</div>,
    failure: (error) => <div>Error loading users: {error}</div>,
    success: (users) => {
      const user = users.find((u) => u.id === userId);
      if (!user) return <div>User not found</div>;

      return fold(postsData, {
        notAsked: () => (
          <div>
            <h2>{user.name}</h2>
            <p>Posts not loaded</p>
          </div>
        ),
        loading: () => (
          <div>
            <h2>{user.name}</h2>
            <p>Loading posts...</p>
          </div>
        ),
        failure: (error) => (
          <div>
            <h2>{user.name}</h2>
            <p>Error loading posts: {error}</p>
          </div>
        ),
        success: (posts) => {
          const userPosts = posts.filter((p) => p.userId === userId);
          return (
            <div>
              <h2>{user.name}</h2>
              <h3>Posts ({userPosts.length})</h3>
              <ul>
                {userPosts.map((post) => (
                  <li key={post.id}>
                    <h4>{post.title}</h4>
                    <p>{post.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          );
        },
      });
    },
  });
};
