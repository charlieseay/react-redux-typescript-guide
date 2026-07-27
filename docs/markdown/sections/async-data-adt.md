# Modelling Async Data with ADT

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [ADT Solution](#adt-solution)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

---

## Introduction

When working with asynchronous data in React and Redux applications, it's common to need to represent different states of data fetching: initial/idle state, loading state, success state with data, and error state. Using Algebraic Data Types (ADT) provides a type-safe way to model these states.

## The Problem

A naive approach might look like this:

```typescript
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several problems:
- Invalid states are representable (e.g., `loading: true` with `data` present)
- No guarantee that data exists when `loading` is false
- Difficult to handle all cases correctly

## ADT Solution

Using discriminated unions (ADTs), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };
```

This ensures that:
- Only valid states are representable
- TypeScript can exhaustively check all cases
- Data is only accessible in the Success state

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | NotAsked
  | Loading
  | Success<D>
  | Failure<E>;

export interface NotAsked {
  readonly type: 'NotAsked';
}

export interface Loading {
  readonly type: 'Loading';
}

export interface Success<D> {
  readonly type: 'Success';
  readonly data: D;
}

export interface Failure<E> {
  readonly type: 'Failure';
  readonly error: E;
}

// Constructors
export const notAsked = (): NotAsked => ({ type: 'NotAsked' });

export const loading = (): Loading => ({ type: 'Loading' });

export const success = <D>(data: D): Success<D> => ({
  type: 'Success',
  data,
});

export const failure = <E>(error: E): Failure<E> => ({
  type: 'Failure',
  error,
});

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is NotAsked =>
  rd.type === 'NotAsked';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is Loading =>
  rd.type === 'Loading';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is Success<D> =>
  rd.type === 'Success';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is Failure<E> =>
  rd.type === 'Failure';

// Utility functions
export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (rd.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Success':
      return patterns.success(rd.data);
    case 'Failure':
      return patterns.failure(rd.error);
  }
};

export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, D2>;
};

export const getOrElse = <E, D>(
  rd: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(rd) ? rd.data : defaultValue;
};
```

### Redux Integration

```typescript
// src/store/users/types.ts

import { RemoteData } from '../../types/remote-data';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UsersState {
  users: RemoteData<string, User[]>;
  selectedUser: RemoteData<string, User>;
}
```

```typescript
// src/store/users/actions.ts

import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);

export const fetchUserRequest = (id: string) =>
  action('FETCH_USER_REQUEST', id);
export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', user);
export const fetchUserFailure = (error: string) =>
  action('FETCH_USER_FAILURE', error);
```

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

## Usage Examples

### React Component with Pattern Matching

```typescript
// src/components/UserList.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { fold } from '../types/remote-data';

export const UserList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      <h1>Users</h1>
      {fold(users, {
        notAsked: () => <div>Click fetch to load users</div>,
        loading: () => <div>Loading users...</div>,
        success: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        ),
        failure: (error) => <div className="error">Error: {error}</div>,
      })}
    </div>
  );
};
```

### React Component with Switch Statement

```typescript
// src/components/UserDetail.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export const UserDetail: React.FC = () => {
  const selectedUser = useSelector(
    (state: RootState) => state.users.selectedUser
  );

  switch (selectedUser.type) {
    case 'NotAsked':
      return <div>Select a user to view details</div>;

    case 'Loading':
      return <div>Loading user details...</div>;

    case 'Success':
      return (
        <div>
          <h2>{selectedUser.data.name}</h2>
          <p>Email: {selectedUser.data.email}</p>
          <p>ID: {selectedUser.data.id}</p>
        </div>
      );

    case 'Failure':
      return <div className="error">Error: {selectedUser.error}</div>;
  }
};
```

### Using Utility Functions

```typescript
// src/components/UserCount.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { map, getOrElse } from '../types/remote-data';

export const UserCount: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  // Transform the data inside RemoteData
  const userCount = map(users, (data) => data.length);

  // Get the count or default to 0
  const count = getOrElse(userCount, 0);

  return <div>Total users: {count}</div>;
};
```

### Async Thunk Example

```typescript
// src/store/users/thunks.ts

import { Dispatch } from 'redux';
import * as actions from './actions';
import { User } from './types';

export const fetchUsers = () => async (dispatch: Dispatch) => {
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
      error instanceof Error ? error.message : 'Unknown error occurred';
    dispatch(actions.fetchUsersFailure(errorMessage));
  }
};

export const fetchUser = (id: string) => async (dispatch: Dispatch) => {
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
      error instanceof Error ? error.message : 'Unknown error occurred';
    dispatch(actions.fetchUserFailure(errorMessage));
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Impossible States**: Invalid state combinations are not representable
3. **Exhaustive Checking**: Compiler warns if you miss a case
4. **Self-Documenting**: The type clearly shows all possible states
5. **Composability**: Easy to transform and combine async data
6. **Testability**: Each state can be easily tested in isolation

### Comparison

**Before (Unsafe):**
```typescript
interface State {
  data: User[] | null;
  loading: boolean;
  error: string | null;
}

// Can represent invalid states:
// { data: [...], loading: true, error: null }
// { data: null, loading: false, error: null }
```

**After (Safe):**
```typescript
type State = RemoteData<string, User[]>;

// Only valid states:
// { type: 'NotAsked' }
// { type: 'Loading' }
// { type: 'Success', data: [...] }
// { type: 'Failure', error: '...' }
```

---

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
import { RemoteData, isSuccess, success, loading, failure } from '../types/remote-data';

export const combineRemoteData = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  if (rd1.type === 'Failure') return rd1 as RemoteData<E, [D1, D2]>;
  if (rd2.type === 'Failure') return rd2 as RemoteData<E, [D1, D2]>;
  if (rd1.type === 'Loading' || rd2.type === 'Loading') {
    return loading();
  }
  return { type: 'NotAsked' };
};
```

### Refreshing Data

```typescript
// Add a refreshing state that preserves old data
export interface Refreshing<D> {
  readonly type: 'Refreshing';
  readonly data: D;
}

export type RemoteDataWithRefresh<E, D> =
  | NotAsked
  | Loading
  | Success<D>
  | Refreshing<D>
  | Failure<E>;
```

This pattern provides a robust, type-safe way to handle asynchronous data in React and Redux applications using TypeScript.
