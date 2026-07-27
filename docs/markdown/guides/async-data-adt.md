# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model all possible states explicitly. Using Algebraic Data Types (ADTs) helps prevent bugs by making impossible states impossible to represent.

## The Problem

A common anti-pattern is to model async data with multiple boolean flags:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has issues:
- Allows impossible states (e.g., `loading: true` and `error: Error` simultaneously)
- Requires checking multiple flags
- Easy to forget edge cases

## The Solution: ADT Pattern

Model async data as a discriminated union with explicit states:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

## Implementation

### Basic Type Definition

```typescript
// types/remote-data.ts
export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({ type: 'NotAsked' });

export const loading = <E, D>(): RemoteData<E, D> => ({ type: 'Loading' });

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NotAsked' } =>
  rd.type === 'NotAsked';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Loading' } =>
  rd.type === 'Loading';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Failure'; error: E } =>
  rd.type === 'Failure';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Success'; data: D } =>
  rd.type === 'Success';

// Utility functions
export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D =>
  isSuccess(rd) ? rd.data : defaultValue;

export const map = <E, D, R>(
  rd: RemoteData<E, D>,
  fn: (data: D) => R
): RemoteData<E, R> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, R>;
};

export const mapError = <E, D, R>(
  rd: RemoteData<E, D>,
  fn: (error: E) => R
): RemoteData<R, D> => {
  if (isFailure(rd)) {
    return failure(fn(rd.error));
  }
  return rd as RemoteData<R, D>;
};

export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (rd.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Failure':
      return handlers.failure(rd.error);
    case 'Success':
      return handlers.success(rd.data);
  }
};
```

### Redux Integration

```typescript
// Example: User list feature
import { RemoteData, notAsked, loading, failure, success } from './types/remote-data';

// State
interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersState {
  users: RemoteData<string, User[]>;
}

const initialState: UsersState = {
  users: notAsked(),
};

// Actions
type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string };

// Reducer
const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return { ...state, users: loading() };
    case 'FETCH_USERS_SUCCESS':
      return { ...state, users: success(action.payload) };
    case 'FETCH_USERS_FAILURE':
      return { ...state, users: failure(action.payload) };
    default:
      return state;
  }
};

// Action creators
const fetchUsersRequest = (): UsersAction => ({
  type: 'FETCH_USERS_REQUEST',
});

const fetchUsersSuccess = (users: User[]): UsersAction => ({
  type: 'FETCH_USERS_SUCCESS',
  payload: users,
});

const fetchUsersFailure = (error: string): UsersAction => ({
  type: 'FETCH_USERS_FAILURE',
  payload: error,
});

// Thunk
const fetchUsers = () => async (dispatch: any) => {
  dispatch(fetchUsersRequest());
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const users = await response.json();
    dispatch(fetchUsersSuccess(users));
  } catch (error) {
    dispatch(fetchUsersFailure(error instanceof Error ? error.message : 'Unknown error'));
  }
};
```

### React Component Usage

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fold, isLoading } from './types/remote-data';

interface RootState {
  users: UsersState;
}

const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersData, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading...</div>,
        failure: (error) => <div className="error">Error: {error}</div>,
        success: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
      })}
    </div>
  );
};

export default UsersList;
```

### Alternative: Using Pattern Matching

```typescript
const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const renderUsers = () => {
    switch (usersData.type) {
      case 'NotAsked':
        return <div>Click to load users</div>;
      case 'Loading':
        return <div>Loading...</div>;
      case 'Failure':
        return <div className="error">Error: {usersData.error}</div>;
      case 'Success':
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
  };

  return (
    <div>
      <h1>Users</h1>
      {renderUsers()}
    </div>
  );
};
```

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
const combineRemoteData = <E, D1, D2, R>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>,
  fn: (d1: D1, d2: D2) => R
): RemoteData<E, R> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success(fn(rd1.data, rd2.data));
  }
  if (isFailure(rd1)) return rd1 as RemoteData<E, R>;
  if (isFailure(rd2)) return rd2 as RemoteData<E, R>;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  return notAsked();
};
```

### Refreshing Data

```typescript
// Keep previous data while loading new data
type RefreshableData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading'; previous?: D }
  | { type: 'Failure'; error: E; previous?: D }
  | { type: 'Success'; data: D };

const refreshing = <E, D>(previous?: D): RefreshableData<E, D> => ({
  type: 'Loading',
  previous,
});
```

## Benefits

1. **Type Safety**: TypeScript ensures all states are handled
2. **Impossible States Impossible**: Can't have `loading` and `error` simultaneously
3. **Explicit State Management**: All states are clearly defined
4. **Better Error Handling**: Forces you to handle all cases
5. **Composability**: Easy to combine and transform remote data

## Best Practices

1. Always use discriminated unions for async state
2. Use constructor functions for consistency
3. Leverage type guards for type narrowing
4. Use `fold` or pattern matching for rendering
5. Consider using libraries like `fp-ts` for more functional utilities

## Related Libraries

- [fp-ts](https://github.com/gcanti/fp-ts) - Functional programming in TypeScript
- [remote-data-ts](https://github.com/devexperts/remote-data-ts) - RemoteData implementation for fp-ts
- [ts-adt](https://github.com/pfgray/ts-adt) - Algebraic data types for TypeScript
