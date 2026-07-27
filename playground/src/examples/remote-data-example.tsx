import React, { useEffect } from 'react';
import {
  RemoteData,
  notAsked,
  loading,
  success,
  failure,
  fold,
  isSuccess,
  isLoading,
  isFailure,
  isNotAsked,
} from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

// Example 1: Using fold for pattern matching
const UserListWithFold: React.FC<{ users: RemoteData<string, User[]> }> = ({
  users,
}) => {
  return (
    <div>
      {fold(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading users...</div>,
        success: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
        failure: (error) => <div className="error">Error: {error}</div>,
      })}
    </div>
  );
};

// Example 2: Using type guards
const UserListWithGuards: React.FC<{ users: RemoteData<string, User[]> }> = ({
  users,
}) => {
  if (isNotAsked(users)) {
    return <div>Click to load users</div>;
  }

  if (isLoading(users)) {
    return <div>Loading users...</div>;
  }

  if (isFailure(users)) {
    return <div className="error">Error: {users.error}</div>;
  }

  if (isSuccess(users)) {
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

  return null;
};

// Example 3: Complete component with state management
const UsersContainer: React.FC = () => {
  const [users, setUsers] = React.useState<RemoteData<string, User[]>>(
    notAsked()
  );

  const fetchUsers = async () => {
    setUsers(loading());
    try {
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: User[] = await response.json();
      setUsers(success(data));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      setUsers(failure(errorMessage));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Users</h1>
      <button onClick={fetchUsers} disabled={isLoading(users)}>
        Refresh
      </button>
      <UserListWithFold users={users} />
    </div>
  );
};

export default UsersContainer;
