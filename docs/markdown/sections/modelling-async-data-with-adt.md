# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations and their various states.

## The Problem

Async data typically has four distinct states:
- **Not Asked** - The request hasn't been initiated yet
- **Loading** - The request is in progress
- **Success** - The request completed successfully with data
- **Failure** - The request failed with an error

Without proper typing, it's easy to access data that doesn't exist or handle states incorrectly.

## Solution: RemoteData ADT

### Basic Implementation

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NOT_ASKED',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'LOADING',
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'SUCCESS',
  data,
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'FAILURE',
  error,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NOT_ASKED' } => remoteData.type === 'NOT_ASKED';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'LOADING' } => remoteData.type === 'LOADING';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'SUCCESS'; data: D } => remoteData.type === 'SUCCESS';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'FAILURE'; error: E } => remoteData.type === 'FAILURE';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'SUCCESS':
      return handlers.success(remoteData.data);
    case 'FAILURE':
      return handlers.failure(remoteData.error);
  }
};

export const map = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, D2>;
};

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};
```

### Usage in Redux

#### State Definition

```typescript
// src/store/users/types.ts
import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  users: RemoteData<string, User[]>;
  selectedUser: RemoteData<string, User>;
}
```

#### Actions

```typescript
// src/store/users/actions.ts
import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);

export const fetchUserRequest = (id: number) =>
  action('FETCH_USER_REQUEST', id);
export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', user);
export const fetchUserFailure = (error: string) =>
  action('FETCH_USER_FAILURE', error);
```

#### Reducer

```typescript
// src/store/users/reducer.ts
import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { UsersState } from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

export const usersReducer = (
  state = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return { ...state, users: loading() };
    case getType(actions.fetchUsersSuccess):
      return { ...state, users: success(action.payload) };
    case getType(actions.fetchUsersFailure):
      return { ...state, users: failure(action.payload) };

    case getType(actions.fetchUserRequest):
      return { ...state, selectedUser: loading() };
    case getType(actions.fetchUserSuccess):
      return { ...state, selectedUser: success(action.payload) };
    case getType(actions.fetchUserFailure):
      return { ...state, selectedUser: failure(action.payload) };

    default:
      return state;
  }
};
```

#### Async Actions (Thunks)

```typescript
// src/store/users/thunks.ts
import { ThunkAction } from 'redux-thunk';
import { RootState } from '../root-reducer';
import * as actions from './actions';
import { ActionType } from 'typesafe-actions';
import { User } from './types';

type UsersAction = ActionType<typeof actions>;
type UsersThunk = ThunkAction<void, RootState, unknown, UsersAction>;

export const fetchUsers = (): UsersThunk => async (dispatch) => {
  dispatch(actions.fetchUsersRequest());
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = await response.json();
    dispatch(actions.fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    dispatch(actions.fetchUsersFailure(errorMessage));
  }
};

export const fetchUser = (id: number): UsersThunk => async (dispatch) => {
  dispatch(actions.fetchUserRequest(id));
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const user: User = await response.json();
    dispatch(actions.fetchUserSuccess(user));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    dispatch(actions.fetchUserFailure(errorMessage));
  }
};
```

### Usage in React Components

#### With Pattern Matching (fold)

```typescript
// src/components/UsersList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/root-reducer';
import { fetchUsers } from '../store/users/thunks';
import { fold } from '../types/remote-data';

const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersRemoteData, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading users...</div>,
        success: (users) => (
          <ul>
            {users.map((user) => (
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

export default UsersList;
```

#### With Type Guards

```typescript
// src/components/UserDetail.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/root-reducer';
import { fetchUser } from '../store/users/thunks';
import { isNotAsked, isLoading, isSuccess, isFailure } from '../types/remote-data';

interface Props {
  userId: number;
}

const UserDetail: React.FC<Props> = ({ userId }) => {
  const dispatch = useDispatch();
  const userRemoteData = useSelector(
    (state: RootState) => state.users.selectedUser
  );

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [dispatch, userId]);

  if (isNotAsked(userRemoteData)) {
    return <div>User not loaded</div>;
  }

  if (isLoading(userRemoteData)) {
    return <div>Loading user...</div>;
  }

  if (isFailure(userRemoteData)) {
    return <div className="error">Error: {userRemoteData.error}</div>;
  }

  if (isSuccess(userRemoteData)) {
    const user = userRemoteData.data;
    return (
      <div>
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    );
  }

  return null;
};

export default UserDetail;
```

### Advanced: With Refresh State

For scenarios where you want to show stale data while refreshing:

```typescript
// src/types/remote-data-refresh.ts

export type RemoteDataWithRefresh<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'REFRESHING'; data: D }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

export const refreshing = <E, D>(data: D): RemoteDataWithRefresh<E, D> => ({
  type: 'REFRESHING',
  data,
});

export const isRefreshing = <E, D>(
  remoteData: RemoteDataWithRefresh<E, D>
): remoteData is { type: 'REFRESHING'; data: D } =>
  remoteData.type === 'REFRESHING';

export const hasData = <E, D>(
  remoteData: RemoteDataWithRefresh<E, D>
): remoteData is { type: 'SUCCESS'; data: D } | { type: 'REFRESHING'; data: D } =>
  remoteData.type === 'SUCCESS' || remoteData.type === 'REFRESHING';
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State Management**: No more `isLoading && data` confusion
3. **Composability**: Easy to combine and transform remote data
4. **Maintainability**: Clear separation of concerns
5. **Error Handling**: Errors are first-class citizens

## Best Practices

1. Always use constructor functions (`notAsked()`, `loading()`, etc.)
2. Use `fold` for exhaustive pattern matching
3. Use type guards when you need early returns
4. Initialize state with `notAsked()` instead of `null` or `undefined`
5. Keep error types specific (use union types for different error kinds)

## Testing

```typescript
// src/store/users/__tests__/reducer.test.ts
import { usersReducer } from '../reducer';
import * as actions from '../actions';
import { notAsked, loading, success, failure, isSuccess } from '../../../types/remote-data';
import { User } from '../types';

describe('usersReducer', () => {
  const mockUsers: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ];

  it('should return initial state', () => {
    const state = usersReducer(undefined, { type: 'UNKNOWN' } as any);
    expect(state.users).toEqual(notAsked());
  });

  it('should handle FETCH_USERS_REQUEST', () => {
    const state = usersReducer(undefined, actions.fetchUsersRequest());
    expect(state.users).toEqual(loading());
  });

  it('should handle FETCH_USERS_SUCCESS', () => {
    const state = usersReducer(
      undefined,
      actions.fetchUsersSuccess(mockUsers)
    );
    expect(isSuccess(state.users)).toBe(true);
    if (isSuccess(state.users)) {
      expect(state.users.data).toEqual(mockUsers);
    }
  });

  it('should handle FETCH_USERS_FAILURE', () => {
    const errorMessage = 'Network error';
    const state = usersReducer(
      undefined,
      actions.fetchUsersFailure(errorMessage)
    );
    expect(state.users).toEqual(failure(errorMessage));
  });
});
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to undefined data access and ensures all states are properly handled.
