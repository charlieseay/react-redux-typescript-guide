# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: ADT Pattern](#the-solution-adt-pattern)
- [Implementation](#implementation)
- [Usage with React Components](#usage-with-react-components)
- [Usage with Redux](#usage-with-redux)
- [Advanced Patterns](#advanced-patterns)

## Introduction

When working with async data in TypeScript applications, it's common to model loading states using boolean flags or nullable values. However, this approach can lead to invalid states and runtime errors. Algebraic Data Types (ADTs) provide a type-safe way to model async data that makes impossible states impossible.

## The Problem

Consider this common pattern:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This allows invalid states like:
- `loading: true, data: someData, error: null` (loading but already has data?)
- `loading: false, data: null, error: null` (not loading, no data, no error?)
- `loading: false, data: someData, error: someError` (has both data and error?)

## The Solution: ADT Pattern

Using discriminated unions (ADTs), we can model async data in a way that only allows valid states:

```typescript
type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };
```

Now only four valid states exist, and TypeScript will enforce this at compile time.

## Implementation

### Basic ADT Definition

```typescript
// async-data.types.ts

export type AsyncData<T, E = Error> =
  | NotAsked
  | Loading
  | Success<T>
  | Failure<E>;

export interface NotAsked {
  readonly type: 'NotAsked';
}

export interface Loading {
  readonly type: 'Loading';
}

export interface Success<T> {
  readonly type: 'Success';
  readonly data: T;
}

export interface Failure<E = Error> {
  readonly type: 'Failure';
  readonly error: E;
}
```

### Constructor Functions

```typescript
// async-data.constructors.ts

import { AsyncData, NotAsked, Loading, Success, Failure } from './async-data.types';

export const notAsked = (): NotAsked => ({
  type: 'NotAsked',
});

export const loading = (): Loading => ({
  type: 'Loading',
});

export const success = <T>(data: T): Success<T> => ({
  type: 'Success',
  data,
});

export const failure = <E = Error>(error: E): Failure<E> => ({
  type: 'Failure',
  error,
});
```

### Type Guards

```typescript
// async-data.guards.ts

import { AsyncData, NotAsked, Loading, Success, Failure } from './async-data.types';

export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is NotAsked =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is Loading =>
  data.type === 'Loading';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is Success<T> =>
  data.type === 'Success';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is Failure<E> =>
  data.type === 'Failure';
```

### Utility Functions

```typescript
// async-data.utils.ts

import { AsyncData } from './async-data.types';
import { isSuccess, isFailure, isLoading } from './async-data.guards';

export const map = <T, U, E>(
  asyncData: AsyncData<T, E>,
  fn: (data: T) => U
): AsyncData<U, E> => {
  if (isSuccess(asyncData)) {
    return { type: 'Success', data: fn(asyncData.data) };
  }
  return asyncData as AsyncData<U, E>;
};

export const mapError = <T, E, F>(
  asyncData: AsyncData<T, E>,
  fn: (error: E) => F
): AsyncData<T, F> => {
  if (isFailure(asyncData)) {
    return { type: 'Failure', error: fn(asyncData.error) };
  }
  return asyncData as AsyncData<T, F>;
};

export const getOrElse = <T, E>(
  asyncData: AsyncData<T, E>,
  defaultValue: T
): T => {
  if (isSuccess(asyncData)) {
    return asyncData.data;
  }
  return defaultValue;
};

export const fold = <T, E, R>(
  asyncData: AsyncData<T, E>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onSuccess: (data: T) => R;
    onFailure: (error: E) => R;
  }
): R => {
  switch (asyncData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Success':
      return handlers.onSuccess(asyncData.data);
    case 'Failure':
      return handlers.onFailure(asyncData.error);
  }
};

export const isRefreshing = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isLoading(asyncData);

export const hasData = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isSuccess(asyncData);

export const hasError = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isFailure(asyncData);
```

### Index Export

```typescript
// async-data.ts

export * from './async-data.types';
export * from './async-data.constructors';
export * from './async-data.guards';
export * from './async-data.utils';
```

## Usage with React Components

### Basic Component Example

```tsx
import React from 'react';
import { AsyncData, fold } from './async-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userData: AsyncData<User>;
  onRetry?: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userData, onRetry }) => {
  return fold(userData, {
    onNotAsked: () => (
      <div className="user-profile">
        <p>Click to load user data</p>
      </div>
    ),
    onLoading: () => (
      <div className="user-profile">
        <div className="spinner">Loading...</div>
      </div>
    ),
    onSuccess: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    ),
    onFailure: (error) => (
      <div className="user-profile error">
        <p>Error: {error.message}</p>
        {onRetry && (
          <button onClick={onRetry}>Retry</button>
        )}
      </div>
    ),
  });
};
```

### Using Pattern Matching

```tsx
import React from 'react';
import { AsyncData, isNotAsked, isLoading, isSuccess, isFailure } from './async-data';

interface DataListProps<T> {
  data: AsyncData<T[]>;
  renderItem: (item: T) => React.ReactNode;
}

export function DataList<T>({ data, renderItem }: DataListProps<T>) {
  if (isNotAsked(data)) {
    return <div>No data requested yet</div>;
  }

  if (isLoading(data)) {
    return <div>Loading...</div>;
  }

  if (isFailure(data)) {
    return <div>Error: {data.error.message}</div>;
  }

  if (isSuccess(data)) {
    return (
      <ul>
        {data.data.map((item, index) => (
          <li key={index}>{renderItem(item)}</li>
        ))}
      </ul>
    );
  }

  // TypeScript ensures exhaustive checking
  const _exhaustive: never = data;
  return _exhaustive;
}
```

### Custom Hook Example

```tsx
import { useState, useEffect } from 'react';
import { AsyncData, notAsked, loading, success, failure } from './async-data';

export function useAsyncData<T>(
  fetchFn: () => Promise<T>,
  deps: React.DependencyList = []
): AsyncData<T> {
  const [data, setData] = useState<AsyncData<T>>(notAsked());

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setData(loading());
      try {
        const result = await fetchFn();
        if (!cancelled) {
          setData(success(result));
        }
      } catch (error) {
        if (!cancelled) {
          setData(failure(error instanceof Error ? error : new Error(String(error))));
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, deps);

  return data;
}

// Usage
function UserComponent({ userId }: { userId: number }) {
  const userData = useAsyncData(
    () => fetch(`/api/users/${userId}`).then(res => res.json()),
    [userId]
  );

  return <UserProfile userData={userData} />;
}
```

## Usage with Redux

### Action Types

```typescript
import { AsyncData, notAsked, loading, success, failure } from './async-data';

// Action Types
export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';
export const RESET_USER = 'RESET_USER';

interface User {
  id: number;
  name: string;
  email: string;
}

interface FetchUserRequestAction {
  type: typeof FETCH_USER_REQUEST;
}

interface FetchUserSuccessAction {
  type: typeof FETCH_USER_SUCCESS;
  payload: User;
}

interface FetchUserFailureAction {
  type: typeof FETCH_USER_FAILURE;
  payload: Error;
}

interface ResetUserAction {
  type: typeof RESET_USER;
}

export type UserActionTypes =
  | FetchUserRequestAction
  | FetchUserSuccessAction
  | FetchUserFailureAction
  | ResetUserAction;
```

### Reducer

```typescript
import { AsyncData, notAsked, loading, success, failure } from './async-data';
import {
  UserActionTypes,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
  RESET_USER,
} from './user.actions';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  user: AsyncData<User>;
}

const initialState: UserState = {
  user: notAsked(),
};

export const userReducer = (
  state = initialState,
  action: UserActionTypes
): UserState => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        user: loading(),
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        user: success(action.payload),
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        user: failure(action.payload),
      };
    case RESET_USER:
      return {
        ...state,
        user: notAsked(),
      };
    default:
      return state;
  }
};
```

### Action Creators with Thunk

```typescript
import { Dispatch } from 'redux';
import {
  UserActionTypes,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
} from './user.actions';

interface User {
  id: number;
  name: string;
  email: string;
}

export const fetchUser = (userId: number) => {
  return async (dispatch: Dispatch<UserActionTypes>) => {
    dispatch({ type: FETCH_USER_REQUEST });

    try {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: User = await response.json();
      dispatch({
        type: FETCH_USER_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: FETCH_USER_FAILURE,
        payload: error instanceof Error ? error : new Error(String(error)),
      });
    }
  };
};
```

### Selectors

```typescript
import { AsyncData, isSuccess, getOrElse } from './async-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  user: {
    user: AsyncData<User>;
  };
}

export const selectUserData = (state: RootState): AsyncData<User> =>
  state.user.user;

export const selectUser = (state: RootState): User | null => {
  const userData = selectUserData(state);
  return isSuccess(userData) ? userData.data : null;
};

export const selectUserOrDefault = (state: RootState, defaultUser: User): User => {
  return getOrElse(selectUserData(state), defaultUser);
};
```

### Connected Component

```tsx
import React, { useEffect } from 'react';
import { connect, ConnectedProps } from 'react-redux';
import { fetchUser } from './user.actions';
import { selectUserData } from './user.selectors';
import { UserProfile } from './UserProfile';

interface RootState {
  user: {
    user: AsyncData<User>;
  };
}

const mapState = (state: RootState) => ({
  userData: selectUserData(state),
});

const mapDispatch = {
  fetchUser,
};

const connector = connect(mapState, mapDispatch);

type PropsFromRedux = ConnectedProps<typeof connector>;

interface OwnProps {
  userId: number;
}

type Props = PropsFromRedux & OwnProps;

const UserContainer: React.FC<Props> = ({ userId, userData, fetchUser }) => {
  useEffect(() => {
    fetchUser(userId);
  }, [userId, fetchUser]);

  return (
    <UserProfile
      userData={userData}
      onRetry={() => fetchUser(userId)}
    />
  );
};

export default connector(UserContainer);
```

## Advanced Patterns

### Combining Multiple Async Data

```typescript
import { AsyncData, isSuccess, success, loading, failure, notAsked } from './async-data';

export const combine2 = <T1, T2, E = Error>(
  data1: AsyncData<T1, E>,
  data2: AsyncData<T2, E>
): AsyncData<[T1, T2], E> => {
  if (data1.type === 'Failure') return data1;
  if (data2.type === 'Failure') return data2;
  if (data1.type === 'Loading' || data2.type === 'Loading') return loading();
  if (data1.type === 'NotAsked' || data2.type === 'NotAsked') return notAsked();
  if (isSuccess(data1) && isSuccess(data2)) {
    return success([data1.data, data2.data] as [T1, T2]);
  }
  return notAsked();
};

export const combineAll = <T, E = Error>(
  dataList: AsyncData<T, E>[]
): AsyncData<T[], E> => {
  const failure = dataList.find(d => d.type === 'Failure');
  if (failure) return failure as AsyncData<T[], E>;

  const loading = dataList.find(d => d.type === 'Loading');
  if (loading) return loading as AsyncData<T[], E>;

  const notAsked = dataList.find(d => d.type === 'NotAsked');
  if (notAsked) return notAsked as AsyncData<T[], E>;

  const allSuccess = dataList.every(isSuccess);
  if (allSuccess) {
    return success(dataList.map(d => (d as Success<T>).data));
  }

  return notAsked();
};
```

### Async Data with Metadata

```typescript
export type AsyncDataWithMeta<T, E = Error, M = {}> =
  | { type: 'NotAsked'; meta?: M }
  | { type: 'Loading'; meta?: M }
  | { type: 'Success'; data: T; meta?: M }
  | { type: 'Failure'; error: E; meta?: M };

export const withMeta = <T, E, M>(
  asyncData: AsyncData<T, E>,
  meta: M
): AsyncDataWithMeta<T, E, M> => {
  return { ...asyncData, meta } as AsyncDataWithMeta<T, E, M>;
};

// Example: Track timestamp
interface TimestampMeta {
  timestamp: number;
}

const dataWithTimestamp = withMeta(
  success({ id: 1, name: 'John' }),
  { timestamp: Date.now() }
);
```

### Refresh Pattern

```typescript
import { AsyncData, isSuccess, loading } from './async-data';

export type RefreshableAsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading'; previousData?: T }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E; previousData?: T };

export const toRefreshing = <T, E>(
  asyncData: AsyncData<T, E>
): RefreshableAsyncData<T, E> => {
  if (isSuccess(asyncData)) {
    return { type: 'Loading', previousData: asyncData.data };
  }
  return loading();
};

export const hasStaleData = <T, E>(
  data: RefreshableAsyncData<T, E>
): boolean => {
  return (
    (data.type === 'Loading' && 'previousData' in data && data.previousData !== undefined) ||
    (data.type === 'Failure' && 'previousData' in data && data.previousData !== undefined)
  );
};
```

## Conclusion

Modelling async data with ADTs provides:

1. **Type Safety**: Invalid states are impossible to represent
2. **Exhaustive Checking**: TypeScript ensures all cases are handled
3. **Better Error Handling**: Errors are first-class citizens
4. **Composability**: Easy to combine and transform async data
5. **Maintainability**: Clear and explicit state management

This pattern is especially valuable in large applications where async data flows are complex and type safety is critical.
