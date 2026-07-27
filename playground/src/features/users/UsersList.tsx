import React from 'react';
import { fold } from '../../types/remote-data';
import { User } from './users.reducer';
import type { RemoteData } from '../../types/remote-data';

interface UsersListProps {
  usersData: RemoteData<string, User[]>;
  onRefresh: () => void;
}

export const UsersList: React.FC<UsersListProps> = ({ usersData, onRefresh }) => {
  return (
    <div className="users-list">
      <div className="users-list-header">
        <h1>Users</h1>
        <button onClick={onRefresh}>Refresh</button>
      </div>
      {fold(usersData, {
        notAsked: () => (
          <div className="users-list-empty">
            <p>Click refresh to load users</p>
          </div>
        ),
        loading: () => (
          <div className="users-list-loading">
            <p>Loading users...</p>
          </div>
        ),
        failure: (error) => (
          <div className="users-list-error">
            <p>Error: {error}</p>
            <button onClick={onRefresh}>Try Again</button>
          </div>
        ),
        success: (users) => (
          <ul className="users-list-items">
            {users.length === 0 ? (
              <li>No users found</li>
            ) : (
              users.map((user) => (
                <li key={user.id} className="user-item">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                </li>
              ))
            )}
          </ul>
        ),
      })}
    </div>
  );
};

export default UsersList;
