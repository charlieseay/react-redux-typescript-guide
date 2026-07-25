# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Implementation

### Basic ADT Pattern

```typescript
// async-data.types.ts
export type AsyncData<T, E = Error> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: T }
  | { type: 'FAILURE'; error: E };

// Constructor functions
export const notAsked = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'NOT_ASKED',
});

export const loading = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'LOADING',
});

export const success = <T, E = Error>(data: T): AsyncData<T, E> => ({
  type: 'SUCCESS',
  data,
});

export const failure = <T, E = Error>(error: E): AsyncData<T, E> => ({
  type: 'FAILURE',
  error,
});
```

### Helper Functions

```typescript
// async-data.helpers.ts
import { AsyncData } from './async-data.types';

export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NOT_ASKED' } =>
  data.type === 'NOT_ASKED';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'LOADING' } =>
  data.type === 'LOADING';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'SUCCESS'; data: T } =>
  data.type === 'SUCCESS';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is { type: 'FAILURE'; error: E } =>
  data.type === 'FAILURE';

export const getData = <T, E>(data: AsyncData<T, E>): T | undefined =>
  isSuccess(data) ? data.data : undefined;

export const getError = <T, E>(data: AsyncData<T, E>): E | undefined =>
  isFailure(data) ? data.error : undefined;

export const map = <T, U, E>(
  data: AsyncData<T, E>,
  fn: (value: T) => U
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return success(fn(data.data));
  }
  return data as AsyncData<U, E>;
};

export const fold = <T, E, R>(
  data: AsyncData<T, E>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onSuccess: (data: T) => R;
    onFailure: (error: E) => R;
  }
): R => {
  switch (data.type) {
    case 'NOT_ASKED':
      return handlers.onNotAsked();
    case 'LOADING':
      return handlers.onLoading();
    case 'SUCCESS':
      return handlers.onSuccess(data.data);
    case 'FAILURE':
      return handlers.onFailure(data.error);
  }
};
```

## Usage Examples

### Redux State

```typescript
// store/users/types.ts
import { AsyncData } from '../../types/async-data.types';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UsersState {
  users: AsyncData<User[], Error>;
  selectedUser: AsyncData<User, Error>;
}
```

### Redux Reducer

```typescript
// store/users/reducer.ts
import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import { notAsked, loading, success, failure } from '../../types/async-data.types';

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

export const usersReducer: Reducer<UsersState, UsersAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return {
        ...state,
        users: loading(),
      };
    case 'FETCH_USERS_SUCCESS':
      return {
        ...state,
        users: success(action.payload),
      };
    case 'FETCH_USERS_FAILURE':
      return {
        ...state,
        users: failure(action.payload),
      };
    default:
      return state;
  }
};
```

### Redux Actions

```typescript
// store/users/actions.ts
import { User } from './types';

export type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: Error };

export const fetchUsersRequest = (): UsersAction => ({
  type: 'FETCH_USERS_REQUEST',
});

export const fetchUsersSuccess = (users: User[]): UsersAction => ({
  type: 'FETCH_USERS_SUCCESS',
  payload: users,
});

export const fetchUsersFailure = (error: Error): UsersAction => ({
  type: 'FETCH_USERS_FAILURE',
  payload: error,
});
```

### React Component

```typescript
// components/UsersList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsers } from '../store/users/thunks';
import { fold } from '../types/async-data.helpers';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return fold(usersData, {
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
    onFailure: (error) => <div>Error: {error.message}</div>,
  });
};
```

### Async Thunk

```typescript
// store/users/thunks.ts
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
    dispatch(fetchUsersFailure(error as Error));
  }
};
```

## Advanced Patterns

### With Refresh State

```typescript
export type AsyncDataWithRefresh<T, E = Error> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'REFRESHING'; data: T }
  | { type: 'SUCCESS'; data: T }
  | { type: 'FAILURE'; error: E };

export const refreshing = <T, E = Error>(data: T): AsyncDataWithRefresh<T, E> => ({
  type: 'REFRESHING',
  data,
});
```

### With Caching

```typescript
export interface CachedAsyncData<T, E = Error> {
  data: AsyncData<T, E>;
  timestamp?: number;
  expiresAt?: number;
}

export const isCacheValid = <T, E>(
  cached: CachedAsyncData<T, E>,
  maxAge: number
): boolean => {
  if (!cached.timestamp) return false;
  return Date.now() - cached.timestamp < maxAge;
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State**: No implicit states like `data === null && loading === false`
3. **Composability**: Easy to compose and transform async data
4. **Testability**: Each state is explicit and easy to test
5. **Maintainability**: Clear patterns for handling async operations

## Best Practices

1. Always use the constructor functions (`notAsked()`, `loading()`, etc.)
2. Use type guards (`isSuccess`, `isFailure`) for type narrowing
3. Prefer `fold` for rendering to ensure all cases are handled
4. Keep error types specific when possible
5. Consider using a library like `fp-ts` for more advanced functional patterns

## Related Patterns

- **RemoteData**: Similar pattern from Elm community
- **Option/Maybe**: For nullable values
- **Either**: For operations that can fail
- **Result**: Rust-inspired error handling
