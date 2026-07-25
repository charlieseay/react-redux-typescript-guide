# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: Remote Data ADT](#the-solution-remote-data-adt)
- [Implementation](#implementation)
- [Usage with React and Redux](#usage-with-react-and-redux)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to model loading states using multiple boolean flags or string constants. However, this approach can lead to impossible states and bugs. Algebraic Data Types (ADTs) provide a better way to model async data by making impossible states unrepresentable.

## The Problem

A typical approach to modeling async data might look like this:

```typescript
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This allows for impossible states:
- `loading: true` with `data` present
- `loading: false` with both `data` and `error` present
- `error` present while `loading: true`

## The Solution: Remote Data ADT

The Remote Data pattern uses a discriminated union to represent all possible states of async data:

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
  | NotAsked
  | Loading
  | Failure<E>
  | Success<D>;

export interface NotAsked {
  readonly type: 'NotAsked';
}

export interface Loading {
  readonly type: 'Loading';
}

export interface Failure<E> {
  readonly type: 'Failure';
  readonly error: E;
}

export interface Success<D> {
  readonly type: 'Success';
  readonly data: D;
}

// Constructors
export const notAsked = (): NotAsked => ({ type: 'NotAsked' });

export const loading = (): Loading => ({ type: 'Loading' });

export const failure = <E>(error: E): Failure<E> => ({
  type: 'Failure',
  error,
});

export const success = <D>(data: D): Success<D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is NotAsked =>
  rd.type === 'NotAsked';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is Loading =>
  rd.type === 'Loading';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is Failure<E> =>
  rd.type === 'Failure';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is Success<D> =>
  rd.type === 'Success';

// Utility functions
export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (rd.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(rd.error);
    case 'Success':
      return patterns.success(rd.data);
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

export const mapError = <E, E2, D>(
  rd: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(rd)) {
    return failure(fn(rd.error));
  }
  return rd as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(
  rd: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(rd) ? rd.data : defaultValue;
};

export const toNullable = <E, D>(rd: RemoteData<E, D>): D | null => {
  return isSuccess(rd) ? rd.data : null;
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

### React Component Usage

```typescript
// src/components/UserList.tsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { fold } from '../types/remote-data';

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading...</div>,
        failure: (error) => <div className="error">Error: {error}</div>,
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

### Alternative Pattern Matching Approach

```typescript
// src/components/UserProfile.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { isNotAsked, isLoading, isFailure, isSuccess } from '../types/remote-data';

export const UserProfile: React.FC = () => {
  const selectedUser = useSelector((state: RootState) => state.users.selectedUser);

  if (isNotAsked(selectedUser)) {
    return <div>No user selected</div>;
  }

  if (isLoading(selectedUser)) {
    return <div>Loading user...</div>;
  }

  if (isFailure(selectedUser)) {
    return <div className="error">Error: {selectedUser.error}</div>;
  }

  if (isSuccess(selectedUser)) {
    const { data: user } = selectedUser;
    return (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    );
  }

  // TypeScript ensures this is unreachable
  return null;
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
```

```typescript
// Usage example
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useRemoteData } from '../hooks/useRemoteData';

export const UserListWithHook: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  const { data, error, isLoading, isSuccess, isFailure } = useRemoteData(users);

  if (isLoading) return <div>Loading...</div>;
  if (isFailure) return <div>Error: {error}</div>;
  if (isSuccess && data) {
    return (
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    );
  }
  return <div>No data</div>;
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **No Impossible States**: The type system prevents invalid state combinations
3. **Explicit State Transitions**: Clear progression through states
4. **Better Error Handling**: Errors are first-class citizens
5. **Composability**: Easy to transform and combine remote data
6. **Testability**: Each state can be easily tested in isolation

## Advanced Patterns

### Combining Multiple RemoteData

```typescript
// src/utils/remote-data-combinators.ts

import { RemoteData, loading, failure, success, isLoading, isFailure, isSuccess } from '../types/remote-data';

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  if (remoteDataList.some(isLoading)) {
    return loading();
  }

  const firstFailure = remoteDataList.find(isFailure);
  if (firstFailure && isFailure(firstFailure)) {
    return failure(firstFailure.error);
  }

  if (remoteDataList.every(isSuccess)) {
    return success(
      remoteDataList.map((rd) => (isSuccess(rd) ? rd.data : (null as never)))
    );
  }

  return { type: 'NotAsked' };
};

export const combine = <E, D1, D2, R>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>,
  fn: (d1: D1, d2: D2) => R
): RemoteData<E, R> => {
  if (isLoading(rd1) || isLoading(rd2)) {
    return loading();
  }

  if (isFailure(rd1)) {
    return failure(rd1.error);
  }

  if (isFailure(rd2)) {
    return failure(rd2.error);
  }

  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success(fn(rd1.data, rd2.data));
  }

  return { type: 'NotAsked' };
};
```

### Refresh Pattern

```typescript
// src/types/refreshable-data.ts

import { RemoteData, isSuccess } from './remote-data';

export type RefreshableData<E, D> = {
  current: RemoteData<E, D>;
  refreshing: boolean;
};

export const createRefreshable = <E, D>(
  current: RemoteData<E, D>,
  refreshing = false
): RefreshableData<E, D> => ({
  current,
  refreshing,
});

export const isRefreshing = <E, D>(rd: RefreshableData<E, D>): boolean =>
  rd.refreshing && isSuccess(rd.current);
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. By making impossible states unrepresentable, you eliminate entire classes of bugs and make your code more maintainable and easier to reason about.
