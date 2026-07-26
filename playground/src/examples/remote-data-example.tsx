import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold, RemoteData } from '../types/remote-data';

// Example types
interface User {
  id: string;
  name: string;
  email: string;
}

interface RootState {
  users: {
    users: RemoteData<string, User[]>;
  };
}

// Example actions
const fetchUsersRequest = () => ({ type: 'FETCH_USERS_REQUEST' as const });

/**
 * Example component demonstrating RemoteData usage
 */
export const UsersListExample: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div className="users-list">
      <h2>Users</h2>
      {fold(users, {
        onNotAsked: () => (
          <div className="not-asked">
            <p>Click to load users</p>
            <button onClick={() => dispatch(fetchUsersRequest())}>
              Load Users
            </button>
          </div>
        ),
        onLoading: () => (
          <div className="loading">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        onFailure: (error) => (
          <div className="error">
            <p>Error loading users: {error}</p>
            <button onClick={() => dispatch(fetchUsersRequest())}>
              Retry
            </button>
          </div>
        ),
        onSuccess: (data) => (
          <div className="success">
            {data.length === 0 ? (
              <p>No users found</p>
            ) : (
              <ul>
                {data.map((user) => (
                  <li key={user.id}>
                    <strong>{user.name}</strong>
                    <br />
                    <span>{user.email}</span>
                  </li>
                ))}
              </ul>
            )}
            <button onClick={() => dispatch(fetchUsersRequest())}>
              Refresh
            </button>
          </div>
        ),
      })}
    </div>
  );
};

/**
 * Example of a reusable RemoteData renderer component
 */
interface RemoteDataViewProps<E, D> {
  data: RemoteData<E, D>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: D) => React.ReactNode;
}

export function RemoteDataView<E, D>({
  data,
  onNotAsked,
  onLoading,
  onFailure,
  onSuccess,
}: RemoteDataViewProps<E, D>): React.ReactElement {
  return (
    <>
      {fold(data, {
        onNotAsked: onNotAsked || (() => null),
        onLoading: onLoading || (() => <div>Loading...</div>),
        onFailure: onFailure || ((error) => <div>Error: {String(error)}</div>),
        onSuccess,
      })}
    </>
  );
}

/**
 * Example usage with RemoteDataView component
 */
export const UsersListWithView: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div className="users-list">
      <h2>Users</h2>
      <RemoteDataView
        data={users}
        onNotAsked={() => (
          <button onClick={() => dispatch(fetchUsersRequest())}>
            Load Users
          </button>
        )}
        onLoading={() => <div className="spinner">Loading...</div>}
        onFailure={(error) => (
          <div>
            <p>Error: {error}</p>
            <button onClick={() => dispatch(fetchUsersRequest())}>Retry</button>
          </div>
        )}
        onSuccess={(data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        )}
      />
    </div>
  );
};
