import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData, notAsked, loading, success, failure } from '../types/async-data.types';
import { fold, isSuccess, isLoading } from '../types/async-data.helpers';

// Example types
interface User {
  id: string;
  name: string;
  email: string;
}

interface AppState {
  users: AsyncData<User[], Error>;
}

// Example component using AsyncData with fold
export const UsersListWithFold: React.FC = () => {
  const usersData = useSelector((state: AppState) => state.users);

  return (
    <div>
      {fold(usersData, {
        onNotAsked: () => <div>Click to load users</div>,
        onLoading: () => <div>Loading users...</div>,
        onSuccess: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
        onFailure: (error) => (
          <div className="error">
            Error: {error.message}
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        ),
      })}
    </div>
  );
};

// Example component using type guards
export const UsersListWithGuards: React.FC = () => {
  const usersData = useSelector((state: AppState) => state.users);

  if (isLoading(usersData)) {
    return <div>Loading users...</div>;
  }

  if (isSuccess(usersData)) {
    return (
      <ul>
        {usersData.data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    );
  }

  return <div>No data available</div>;
};

// Example reducer
type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: Error };

export const usersReducer = (
  state: AsyncData<User[], Error> = notAsked(),
  action: UsersAction
): AsyncData<User[], Error> => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return loading();
    case 'FETCH_USERS_SUCCESS':
      return success(action.payload);
    case 'FETCH_USERS_FAILURE':
      return failure(action.payload);
    default:
      return state;
  }
};

// Example thunk
export const fetchUsers = () => async (dispatch: any) => {
  dispatch({ type: 'FETCH_USERS_REQUEST' });

  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = await response.json();
    dispatch({ type: 'FETCH_USERS_SUCCESS', payload: users });
  } catch (error) {
    dispatch({
      type: 'FETCH_USERS_FAILURE',
      payload: error instanceof Error ? error : new Error('Unknown error'),
    });
  }
};

// Example with custom error type
interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export const UsersListWithCustomError: React.FC<{
  data: AsyncData<User[], ApiError>;
}> = ({ data }) => {
  return fold(data, {
    onNotAsked: () => <div>Ready to load</div>,
    onLoading: () => <div>Loading...</div>,
    onSuccess: (users) => (
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    ),
    onFailure: (error) => (
      <div>
        <h3>Error {error.code}</h3>
        <p>{error.message}</p>
        {error.details && <pre>{JSON.stringify(error.details, null, 2)}</pre>}
      </div>
    ),
  });
};
