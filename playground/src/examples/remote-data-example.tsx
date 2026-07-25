/**
 * Example usage of RemoteData ADT in a React component
 */
import React from 'react';
import {
  RemoteData,
  notAsked,
  loading,
  success,
  failure,
  fold,
  isSuccess,
} from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  userId: number;
}

export const UserProfile: React.FC<Props> = ({ userId }) => {
  const [userData, setUserData] = React.useState<RemoteData<string, User>>(
    notAsked()
  );

  const fetchUser = React.useCallback(async () => {
    setUserData(loading());
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      const user = await response.json();
      setUserData(success(user));
    } catch (error) {
      setUserData(
        failure(error instanceof Error ? error.message : 'Unknown error')
      );
    }
  }, [userId]);

  React.useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <div className="user-profile">
      {fold(userData, {
        notAsked: () => (
          <div>
            <button onClick={fetchUser}>Load User</button>
          </div>
        ),
        loading: () => (
          <div className="loading">
            <span>Loading user...</span>
          </div>
        ),
        failure: (error) => (
          <div className="error">
            <p>Error: {error}</p>
            <button onClick={fetchUser}>Retry</button>
          </div>
        ),
        success: (user) => (
          <div className="user-details">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
            <button onClick={fetchUser}>Refresh</button>
          </div>
        ),
      })}
    </div>
  );
};

// Alternative pattern using switch statement
export const UserProfileAlt: React.FC<Props> = ({ userId }) => {
  const [userData, setUserData] = React.useState<RemoteData<string, User>>(
    notAsked()
  );

  const fetchUser = React.useCallback(async () => {
    setUserData(loading());
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      const user = await response.json();
      setUserData(success(user));
    } catch (error) {
      setUserData(
        failure(error instanceof Error ? error.message : 'Unknown error')
      );
    }
  }, [userId]);

  React.useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const renderContent = () => {
    switch (userData.type) {
      case 'NOT_ASKED':
        return (
          <div>
            <button onClick={fetchUser}>Load User</button>
          </div>
        );
      case 'LOADING':
        return (
          <div className="loading">
            <span>Loading user...</span>
          </div>
        );
      case 'FAILURE':
        return (
          <div className="error">
            <p>Error: {userData.error}</p>
            <button onClick={fetchUser}>Retry</button>
          </div>
        );
      case 'SUCCESS':
        return (
          <div className="user-details">
            <h2>{userData.data.name}</h2>
            <p>Email: {userData.data.email}</p>
            <p>ID: {userData.data.id}</p>
            <button onClick={fetchUser}>Refresh</button>
          </div>
        );
    }
  };

  return <div className="user-profile">{renderContent()}</div>;
};

// Example with multiple remote data sources
export const UserWithPosts: React.FC<Props> = ({ userId }) => {
  const [userData, setUserData] = React.useState<RemoteData<string, User>>(
    notAsked()
  );
  const [postsData, setPostsData] = React.useState<
    RemoteData<string, string[]>
  >(notAsked());

  React.useEffect(() => {
    const fetchData = async () => {
      setUserData(loading());
      setPostsData(loading());

      try {
        const userResponse = await fetch(`/api/users/${userId}`);
        if (!userResponse.ok) throw new Error('Failed to fetch user');
        const user = await userResponse.json();
        setUserData(success(user));

        const postsResponse = await fetch(`/api/users/${userId}/posts`);
        if (!postsResponse.ok) throw new Error('Failed to fetch posts');
        const posts = await postsResponse.json();
        setPostsData(success(posts));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Unknown error';
        setUserData(failure(errorMessage));
        setPostsData(failure(errorMessage));
      }
    };

    fetchData();
  }, [userId]);

  const isLoading = userData.type === 'LOADING' || postsData.type === 'LOADING';
  const hasError = userData.type === 'FAILURE' || postsData.type === 'FAILURE';
  const isReady = isSuccess(userData) && isSuccess(postsData);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (hasError) {
    const error =
      userData.type === 'FAILURE' ? userData.error : postsData.type === 'FAILURE' ? postsData.error : 'Unknown error';
    return <div>Error: {error}</div>;
  }

  if (isReady) {
    return (
      <div>
        <h2>{userData.data.name}</h2>
        <h3>Posts:</h3>
        <ul>
          {postsData.data.map((post, index) => (
            <li key={index}>{post}</li>
          ))}
        </ul>
      </div>
    );
  }

  return <div>Not loaded</div>;
};
