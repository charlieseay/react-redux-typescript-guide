# Modelling Async Data with Algebraic Data Types (ADT)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: ADT Pattern](#the-solution-adt-pattern)
- [Implementation](#implementation)
- [Usage with React & Redux](#usage-with-react--redux)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to encounter scenarios where you need to represent different states of data fetching: not started, loading, success, or failure. Using Algebraic Data Types (ADT) provides a type-safe and elegant solution to model these states.

## The Problem

A naive approach might look like this:

```typescript
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- Invalid states are representable (e.g., `loading: true` with `data` present)
- No clear distinction between "not started" and "loaded with null data"
- Difficult to handle all cases exhaustively

## The Solution: ADT Pattern

Using discriminated unions (ADT), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

This ensures only valid states are representable.

## Implementation

### Basic RemoteData Type

```typescript
// types/remote-data.ts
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
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onFailure: (error: E) => R;
    onSuccess: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Failure':
      return handlers.onFailure(remoteData.error);
    case 'Success':
      return handlers.onSuccess(remoteData.data);
    default:
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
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

## Usage with React & Redux

### Redux State

```typescript
// store/users/types.ts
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

### Redux Actions

```typescript
// store/users/actions.ts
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
// store/users/reducer.ts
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
// components/UsersList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      {fold(users, {
        onNotAsked: () => <div>Click to load users</div>,
        onLoading: () => <div>Loading users...</div>,
        onFailure: (error) => <div>Error: {error}</div>,
        onSuccess: (data) => (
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

### Custom Hook

```typescript
// hooks/useRemoteData.ts
import { RemoteData, fold } from '../types/remote-data';

export interface RemoteDataRenderProps<E, D> {
  notAsked?: () => React.ReactNode;
  loading?: () => React.ReactNode;
  failure?: (error: E) => React.ReactNode;
  success: (data: D) => React.ReactNode;
}

export const useRemoteData = <E, D>(
  remoteData: RemoteData<E, D>,
  renderProps: RemoteDataRenderProps<E, D>
): React.ReactNode => {
  return fold(remoteData, {
    onNotAsked: renderProps.notAsked || (() => null),
    onLoading: renderProps.loading || (() => 'Loading...'),
    onFailure: renderProps.failure || ((error) => `Error: ${error}`),
    onSuccess: renderProps.success,
  });
};
```

### Usage with Custom Hook

```typescript
// components/UsersListWithHook.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { useRemoteData } from '../hooks/useRemoteData';

export const UsersListWithHook: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      {useRemoteData(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div className="spinner">Loading...</div>,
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

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Impossible States**: Invalid state combinations cannot be represented
3. **Exhaustive Checking**: Compiler warns if you miss a case
4. **Clear Intent**: Code explicitly shows what state the data is in
5. **Composability**: Easy to transform and combine remote data
6. **Testability**: Each state can be tested independently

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

### Async/Await Integration

```typescript
export const fromPromise = async <D>(
  promise: Promise<D>
): Promise<RemoteData<Error, D>> => {
  try {
    const data = await promise;
    return success(data);
  } catch (error) {
    return failure(error instanceof Error ? error : new Error(String(error)));
  }
};
```

This pattern provides a robust foundation for handling asynchronous data in TypeScript applications, ensuring type safety and preventing common bugs related to state management.
