# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

## Introduction

When working with async data in React and Redux applications, it's common to need to represent different states of data fetching: initial/idle, loading, success, and error states. Using Algebraic Data Types (ADTs) provides a type-safe and elegant solution to model these states.

## The Problem with Boolean Flags

A naive approach might use multiple boolean flags:

```typescript
interface UserState {
  user: User | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}
```

This approach has several problems:
- Invalid states are representable (e.g., `isLoading: true` and `isError: true` simultaneously)
- No compile-time guarantees that you've handled all cases
- Easy to forget to reset flags when transitioning between states

## ADT Approach

Using discriminated unions (ADTs), we can model async data in a way that makes invalid states unrepresentable:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };
```

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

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
    onNotAsked: () => R;
    onLoading: () => R;
    onSuccess: (data: D) => R;
    onFailure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Success':
      return handlers.onSuccess(remoteData.data);
    case 'Failure':
      return handlers.onFailure(remoteData.error);
  }
};
```

### Redux Integration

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

```typescript
// src/store/users/reducer.ts

import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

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
    case 'FETCH_USER_REQUEST':
      return {
        ...state,
        selectedUser: loading(),
      };
    case 'FETCH_USER_SUCCESS':
      return {
        ...state,
        selectedUser: success(action.payload),
      };
    case 'FETCH_USER_FAILURE':
      return {
        ...state,
        selectedUser: failure(action.payload),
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
  | { type: 'FETCH_USERS_FAILURE'; payload: string }
  | { type: 'FETCH_USER_REQUEST'; payload: number }
  | { type: 'FETCH_USER_SUCCESS'; payload: User }
  | { type: 'FETCH_USER_FAILURE'; payload: string };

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

export const fetchUserRequest = (id: number): UsersAction => ({
  type: 'FETCH_USER_REQUEST',
  payload: id,
});

export const fetchUserSuccess = (user: User): UsersAction => ({
  type: 'FETCH_USER_SUCCESS',
  payload: user,
});

export const fetchUserFailure = (error: string): UsersAction => ({
  type: 'FETCH_USER_FAILURE',
  payload: error,
});
```

## Usage Examples

### React Component with Pattern Matching

```typescript
// src/components/UsersList.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      <h1>Users</h1>
      {fold(users, {
        onNotAsked: () => <div>Click the button to load users</div>,
        onLoading: () => <div>Loading users...</div>,
        onSuccess: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
        onFailure: (error) => <div className="error">Error: {error}</div>,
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

### Using Helper Functions

```typescript
// src/components/UsersCount.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { map, getOrElse } from '../types/remote-data';

export const UsersCount: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  
  // Transform the data if it exists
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
import {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
  UsersAction,
} from './actions';
import { User } from './types';

export const fetchUsers = () => async (dispatch: Dispatch<UsersAction>) => {
  dispatch(fetchUsersRequest());
  
  try {
    const response = await fetch('https://api.example.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: User[] = await response.json();
    dispatch(fetchUsersSuccess(data));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch(fetchUsersFailure(errorMessage));
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Invalid States Impossible**: Can't have `loading` and `error` at the same time
3. **Exhaustive Checking**: Compiler warns if you forget to handle a case
4. **Clear Intent**: Code explicitly shows what state the data is in
5. **Composability**: Easy to transform and combine remote data
6. **Testability**: Each state is easy to test in isolation

### Comparison

**Before (Boolean Flags):**
```typescript
if (state.isLoading) {
  return <Spinner />;
}
if (state.isError) {
  return <Error message={state.error} />;
}
if (state.data) {
  return <DataView data={state.data} />;
}
return <EmptyState />;
```

**After (ADT):**
```typescript
return fold(state.data, {
  onNotAsked: () => <EmptyState />,
  onLoading: () => <Spinner />,
  onSuccess: (data) => <DataView data={data} />,
  onFailure: (error) => <Error message={error} />,
});
```

The ADT approach provides compile-time guarantees that all cases are handled and makes the code more maintainable and less error-prone.
