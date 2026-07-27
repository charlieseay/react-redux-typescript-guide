import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  RemoteData,
  fold,
  isSuccess,
  isLoading,
  map,
  combine,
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

// Example state shape
interface AppState {
  users: RemoteData<string, User[]>;
  posts: RemoteData<string, Post[]>;
}

// Example component using fold pattern
export const UsersListWithFold: React.FC = () => {
  const users = useSelector((state: { app: AppState }) => state.app.users);

  return (
    <div className="users-list">
      <h2>Users</h2>
      {fold(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => (
          <div className="loading">
            <span>Loading users...</span>
          </div>
        ),
        success: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong>
                <br />
                <small>{user.email}</small>
              </li>
            ))}
          </ul>
        ),
        failure: (error) => (
          <div className="error">
            <p>Error loading users: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ),
      })}
    </div>
  );
};

// Example component using type guards
export const UsersListWithGuards: React.FC = () => {
  const users = useSelector((state: { app: AppState }) => state.app.users);

  if (isLoading(users)) {
    return <div>Loading...</div>;
  }

  if (isSuccess(users)) {
    return (
      <ul>
        {users.data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    );
  }

  return <div>No data available</div>;
};

// Example component combining multiple remote data sources
export const UserPostsView: React.FC = () => {
  const users = useSelector((state: { app: AppState }) => state.app.users);
  const posts = useSelector((state: { app: AppState }) => state.app.posts);

  const combined = combine(users, posts);

  return (
    <div className="user-posts">
      <h2>Users and Posts</h2>
      {fold(combined, {
        notAsked: () => <div>Data not loaded</div>,
        loading: () => <div>Loading data...</div>,
        success: ([usersData, postsData]) => (
          <div>
            <p>Loaded {usersData.length} users</p>
            <p>Loaded {postsData.length} posts</p>
            {usersData.map((user) => {
              const userPosts = postsData.filter((p) => p.userId === user.id);
              return (
                <div key={user.id} className="user-section">
                  <h3>{user.name}</h3>
                  <ul>
                    {userPosts.map((post) => (
                      <li key={post.id}>{post.title}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ),
        failure: (error) => <div className="error">Error: {error}</div>,
      })}
    </div>
  );
};

// Example of mapping over remote data
export const UserNamesOnly: React.FC = () => {
  const users = useSelector((state: { app: AppState }) => state.app.users);
  const userNames = map(users, (data) => data.map((u) => u.name));

  return (
    <div>
      <h2>User Names</h2>
      {fold(userNames, {
        notAsked: () => null,
        loading: () => <div>Loading...</div>,
        success: (names) => (
          <ul>
            {names.map((name, idx) => (
              <li key={idx}>{name}</li>
            ))}
          </ul>
        ),
        failure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};

// Custom hook example
export const useRemoteData = <E, D>(
  selector: (state: any) => RemoteData<E, D>
) => {
  const remoteData = useSelector(selector);

  return {
    data: isSuccess(remoteData) ? remoteData.data : undefined,
    error: remoteData.type === 'FAILURE' ? remoteData.error : undefined,
    isLoading: isLoading(remoteData),
    isSuccess: isSuccess(remoteData),
    isNotAsked: remoteData.type === 'NOT_ASKED',
    remoteData,
  };
};

// Using the custom hook
export const UsersWithHook: React.FC = () => {
  const { data, error, isLoading, isNotAsked } = useRemoteData(
    (state: { app: AppState }) => state.app.users
  );

  if (isNotAsked) {
    return <div>Click to load</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (data) {
    return (
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    );
  }

  return null;
};
