# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Solution: RemoteData ADT

### Basic Implementation

```typescript
// remote-data.ts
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
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'SUCCESS':
      return patterns.success(remoteData.data);
    case 'FAILURE':
      return patterns.failure(remoteData.error);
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

export const mapError = <E, E2, D>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};
```

### Usage in Redux

#### State Definition

```typescript
// types.ts
import { RemoteData } from './remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AppState {
  users: RemoteData<string, User[]>;
  currentUser: RemoteData<string, User>;
}
```

#### Reducer

```typescript
// reducer.ts
import { Reducer } from 'redux';
import { AppState } from './types';
import { notAsked, loading, success, failure } from './remote-data';

const initialState: AppState = {
  users: notAsked(),
  currentUser: notAsked(),
};

type Action =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string }
  | { type: 'FETCH_USER_REQUEST' }
  | { type: 'FETCH_USER_SUCCESS'; payload: User }
  | { type: 'FETCH_USER_FAILURE'; payload: string };

export const reducer: Reducer<AppState, Action> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return { ...state, users: loading() };
    case 'FETCH_USERS_SUCCESS':
      return { ...state, users: success(action.payload) };
    case 'FETCH_USERS_FAILURE':
      return { ...state, users: failure(action.payload) };
    case 'FETCH_USER_REQUEST':
      return { ...state, currentUser: loading() };
    case 'FETCH_USER_SUCCESS':
      return { ...state, currentUser: success(action.payload) };
    case 'FETCH_USER_FAILURE':
      return { ...state, currentUser: failure(action.payload) };
    default:
      return state;
  }
};
```

#### Action Creators with Thunk

```typescript
// actions.ts
import { ThunkAction } from 'redux-thunk';
import { AppState, User } from './types';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  AppState,
  unknown,
  Action
>;

export const fetchUsers = (): AppThunk => async (dispatch) => {
  dispatch({ type: 'FETCH_USERS_REQUEST' });
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const data: User[] = await response.json();
    dispatch({ type: 'FETCH_USERS_SUCCESS', payload: data });
  } catch (error) {
    dispatch({
      type: 'FETCH_USERS_FAILURE',
      payload: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

export const fetchUser = (id: number): AppThunk => async (dispatch) => {
  dispatch({ type: 'FETCH_USER_REQUEST' });
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    const data: User = await response.json();
    dispatch({ type: 'FETCH_USER_SUCCESS', payload: data });
  } catch (error) {
    dispatch({
      type: 'FETCH_USER_FAILURE',
      payload: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
```

### Usage in React Components

#### Using fold pattern

```typescript
// UserList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from './types';
import { fetchUsers } from './actions';
import { fold } from './remote-data';

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: AppState) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return fold(users, {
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
    failure: (error) => <div>Error: {error}</div>,
  });
};
```

#### Using type guards

```typescript
// UserProfile.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from './types';
import { fetchUser } from './actions';
import { isLoading, isSuccess, isFailure } from './remote-data';

interface Props {
  userId: number;
}

export const UserProfile: React.FC<Props> = ({ userId }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state: AppState) => state.currentUser);

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [dispatch, userId]);

  if (isLoading(currentUser)) {
    return <div>Loading user profile...</div>;
  }

  if (isFailure(currentUser)) {
    return <div>Error: {currentUser.error}</div>;
  }

  if (isSuccess(currentUser)) {
    const { data: user } = currentUser;
    return (
      <div>
        <h1>{user.name}</h1>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    );
  }

  return <div>No user data available</div>;
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State**: No more boolean flags like `isLoading` and `error`
3. **Composability**: Easy to transform and combine remote data
4. **Predictability**: Clear state transitions
5. **No Invalid States**: Impossible to have both loading and error at the same time

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];
  
  for (const rd of remoteDataList) {
    if (isNotAsked(rd)) {
      return notAsked();
    }
    if (isLoading(rd)) {
      return loading();
    }
    if (isFailure(rd)) {
      return failure(rd.error);
    }
    if (isSuccess(rd)) {
      results.push(rd.data);
    }
  }
  
  return success(results);
};
```

### Refreshing Data

```typescript
// Add a refreshing state
export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'REFRESHING'; data: D }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

export const refreshing = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'REFRESHING',
  data,
});

export const isRefreshing = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'REFRESHING'; data: D } =>
  remoteData.type === 'REFRESHING';
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to inconsistent state and makes your code more maintainable and predictable.
