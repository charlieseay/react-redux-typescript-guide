# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

## Introduction

When working with async data in React and Redux applications, it's common to need to represent different states of data fetching: initial, loading, success, and error. Using Algebraic Data Types (ADTs) provides a type-safe and elegant solution to model these states.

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
- Invalid states are possible (e.g., `isLoading: true` and `isError: true` simultaneously)
- Difficult to ensure all combinations are handled
- Not type-safe when accessing data

## ADT Approach

Using a discriminated union (ADT), we can model async data with mutually exclusive states:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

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
  patterns: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(remoteData.error);
    case 'Success':
      return patterns.success(remoteData.data);
  }
};
```

## Usage Examples

### Redux State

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

### Redux Actions

```typescript
// src/store/users/actions.ts
import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);
```

### Redux Reducer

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
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return {
        ...state,
        users: loading(),
      };
    case getType(actions.fetchUsersSuccess):
      return {
        ...state,
        users: success(action.payload),
      };
    case getType(actions.fetchUsersFailure):
      return {
        ...state,
        users: failure(action.payload),
      };
    default:
      return state;
  }
};
```

### React Component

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
      {fold(users, {
        notAsked: () => <div>Click fetch to load users</div>,
        loading: () => <div>Loading users...</div>,
        failure: (error) => <div>Error: {error}</div>,
        success: (data) => (
          <ul>
            {data.map((user) => (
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
```

### Alternative Component Pattern with Switch

```typescript
// src/components/UserListSwitch.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export const UserListSwitch: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  switch (users.type) {
    case 'NotAsked':
      return <div>Click fetch to load users</div>;
    case 'Loading':
      return <div>Loading users...</div>;
    case 'Failure':
      return <div>Error: {users.error}</div>;
    case 'Success':
      return (
        <ul>
          {users.data.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      );
  }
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
    const response = await fetch('https://api.example.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: User[] = await response.json();
    dispatch(actions.fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch(actions.fetchUsersFailure(errorMessage));
  }
};
```

### Custom Hook for RemoteData

```typescript
// src/hooks/useRemoteData.ts
import { RemoteData, isSuccess, isFailure, isLoading } from '../types/remote-data';

export const useRemoteData = <E, D>(remoteData: RemoteData<E, D>) => {
  return {
    data: isSuccess(remoteData) ? remoteData.data : undefined,
    error: isFailure(remoteData) ? remoteData.error : undefined,
    isLoading: isLoading(remoteData),
    isSuccess: isSuccess(remoteData),
    isFailure: isFailure(remoteData),
  };
};

// Usage in component
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useRemoteData } from '../hooks/useRemoteData';

export const UserListWithHook: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  const { data, error, isLoading } = useRemoteData(users);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data</div>;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>
          {user.name} - {user.email}
        </li>
      ))}
    </ul>
  );
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Impossible States Impossible**: Can't have contradictory flags
3. **Explicit State Handling**: Forces you to consider all cases
4. **Better Refactoring**: Changes to the type are caught at compile time
5. **Self-Documenting**: The type itself documents all possible states
6. **Composability**: Easy to map, chain, and transform data
7. **Testability**: Each state can be easily tested in isolation

## Advanced Patterns

### Combining Multiple RemoteData

```typescript
// src/utils/remote-data-combinators.ts
import { RemoteData, loading, failure, success, isSuccess, isFailure, isLoading } from '../types/remote-data';

export const combine2 = <E, A, B>(
  a: RemoteData<E, A>,
  b: RemoteData<E, B>
): RemoteData<E, [A, B]> => {
  if (isFailure(a)) return a;
  if (isFailure(b)) return b;
  if (isLoading(a) || isLoading(b)) return loading();
  if (isSuccess(a) && isSuccess(b)) {
    return success([a.data, b.data]);
  }
  return { type: 'NotAsked' };
};

export const combineAll = <E, D>(
  remoteDataArray: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const failure = remoteDataArray.find(isFailure);
  if (failure) return failure as RemoteData<E, D[]>;

  const hasLoading = remoteDataArray.some(isLoading);
  if (hasLoading) return loading();

  const allSuccess = remoteDataArray.every(isSuccess);
  if (allSuccess) {
    return success(
      remoteDataArray.map((rd) => (rd as { type: 'Success'; data: D }).data)
    );
  }

  return { type: 'NotAsked' };
};
```

### Refresh Pattern

```typescript
// src/types/refreshable-data.ts
import { RemoteData } from './remote-data';

export type RefreshableData<E, D> =
  | RemoteData<E, D>
  | { type: 'Refreshing'; data: D };

export const refreshing = <E, D>(data: D): RefreshableData<E, D> => ({
  type: 'Refreshing',
  data,
});

export const isRefreshing = <E, D>(
  refreshableData: RefreshableData<E, D>
): refreshableData is { type: 'Refreshing'; data: D } =>
  refreshableData.type === 'Refreshing';
```

This guide provides a comprehensive approach to modelling async data using Algebraic Data Types in TypeScript, ensuring type safety and eliminating impossible states in your React-Redux applications.
