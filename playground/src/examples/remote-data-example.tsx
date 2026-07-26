import React from 'react';
import { RemoteData, fold } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface State {
  users: RemoteData<string, User[]>;
}

export const RemoteDataExample: React.FC = () => {
  const [state, setState] = React.useState<State>({
    users: RemoteData.notAsked(),
  });

  const fetchUsers = async () => {
    setState({ users: RemoteData.loading() });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const users: User[] = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      ];
      setState({ users: RemoteData.success(users) });
    } catch (error) {
      setState({ users: RemoteData.failure('Failed to fetch users') });
    }
  };

  return (
    <div>
      <h1>Remote Data Example</h1>
      <button onClick={fetchUsers}>Fetch Users</button>
      <div style={{ marginTop: '20px' }}>
        {fold(state.users, {
          notAsked: () => <p>Click the button to load users</p>,
          loading: () => <p>Loading users...</p>,
          failure: (error) => <p style={{ color: 'red' }}>Error: {error}</p>,
          success: (users) => (
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  <strong>{user.name}</strong> - {user.email}
                </li>
              ))}
            </ul>
          ),
        })}
      </div>
    </div>
  );
};
