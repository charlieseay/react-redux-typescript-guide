# Modelling Async Data with ADT

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADT) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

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
export const map = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => R
): RemoteData<E, R> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, R>;
};

export const mapError = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => R
): RemoteData<R, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<R, D>;
};

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return defaultValue;
};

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
```

### Usage in Redux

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
}
```

```typescript
// src/store/users/reducer.ts
import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import * as RemoteData from '../../types/remote-data';

const initialState: UsersState = {
  users: RemoteData.notAsked(),
};

export const usersReducer: Reducer<UsersState, UsersAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return {
        ...state,
        users: RemoteData.loading(),
      };
    case 'FETCH_USERS_SUCCESS':
      return {
        ...state,
        users: RemoteData.success(action.payload),
      };
    case 'FETCH_USERS_FAILURE':
      return {
        ...state,
        users: RemoteData.failure(action.payload),
      };
    default:
      return state;
  }
};
```

```typescript
// src/store/users/actions.ts
import { User } from './types';

export type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string };

export const fetchUsersRequest = (): UsersAction => ({
  type: 'FETCH_USERS_REQUEST',
});

export const fetchUsersSuccess = (users: User[]): UsersAction => ({
  type: 'FETCH_USERS_SUCCESS',
  payload: users,
});

export const fetchUsersFailure = (error: string): UsersAction => ({
  type: 'FETCH_USERS_FAILURE',
  payload: error,
});
```

### Usage in React Components

```typescript
// src/components/UserList.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import * as RemoteData from '../types/remote-data';

export const UserList: React.FC = () => {
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      {RemoteData.fold(usersRemoteData, {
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
        failure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};
```

### Alternative Pattern Matching Approach

```typescript
// src/components/UserListWithSwitch.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export const UserListWithSwitch: React.FC = () => {
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  switch (usersRemoteData.type) {
    case 'NOT_ASKED':
      return <div>Click to load users</div>;
    case 'LOADING':
      return <div>Loading users...</div>;
    case 'SUCCESS':
      return (
        <ul>
          {usersRemoteData.data.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      );
    case 'FAILURE':
      return <div>Error: {usersRemoteData.error}</div>;
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State**: No more `isLoading && data && !error` confusion
3. **Composability**: Easy to transform and combine remote data
4. **Maintainability**: Clear separation of concerns
5. **No Invalid States**: Impossible to have `loading: true` and `data: []` simultaneously

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isFailure(rd1)) return rd1;
  if (isFailure(rd2)) return rd2;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  if (isNotAsked(rd1) || isNotAsked(rd2)) return notAsked();
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return notAsked();
};
```

### Async Thunk Integration

```typescript
// src/store/users/thunks.ts
import { Dispatch } from 'redux';
import { fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { User } from './types';

export const fetchUsers = () => async (dispatch: Dispatch) => {
  dispatch(fetchUsersRequest());
  
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = await response.json();
    dispatch(fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch(fetchUsersFailure(errorMessage));
  }
};
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe approach to handling asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to inconsistent state and makes your code more maintainable and easier to reason about.
