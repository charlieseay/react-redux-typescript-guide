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

When working with asynchronous data in React and Redux applications, it's common to encounter states like loading, success, and error. Using Algebraic Data Types (ADT) provides a type-safe way to model these states and eliminates impossible states.

## The Problem

A naive approach to modeling async data might look like this:

```typescript
interface BadAsyncData<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several problems:
- It allows impossible states (e.g., `loading: true` with `data` present)
- No compile-time guarantees about which fields are available
- Easy to forget to check all states

## The Solution: ADT Pattern

Using discriminated unions (ADT), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };
```

This pattern ensures:
- Only valid states are representable
- TypeScript can narrow types based on the discriminant
- Exhaustive pattern matching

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
  readonly type: 'NOT_ASKED';
}

export interface Loading {
  readonly type: 'LOADING';
}

export interface Failure<E> {
  readonly type: 'FAILURE';
  readonly error: E;
}

export interface Success<D> {
  readonly type: 'SUCCESS';
  readonly data: D;
}

// Constructors
export const notAsked = (): NotAsked => ({ type: 'NOT_ASKED' });

export const loading = (): Loading => ({ type: 'LOADING' });

export const failure = <E>(error: E): Failure<E> => ({
  type: 'FAILURE',
  error,
});

export const success = <D>(data: D): Success<D> => ({
  type: 'SUCCESS',
  data,
});

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is NotAsked =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is Loading =>
  rd.type === 'LOADING';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is Failure<E> =>
  rd.type === 'FAILURE';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is Success<D> =>
  rd.type === 'SUCCESS';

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
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'FAILURE':
      return patterns.failure(rd.error);
    case 'SUCCESS':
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

## Usage with React Components

### Basic Component Example

```typescript
// src/components/UserProfile.tsx

import React from 'react';
import { RemoteData, fold } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userData, onRetry }) => {
  return fold(userData, {
    notAsked: () => (
      <div className="user-profile">
        <p>Click fetch to load user data</p>
      </div>
    ),
    loading: () => (
      <div className="user-profile">
        <div className="spinner">Loading...</div>
      </div>
    ),
    failure: (error) => (
      <div className="user-profile error">
        <p>Error: {error.message}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    ),
    success: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    ),
  });
};
```

### Using Type Guards

```typescript
// src/components/UserProfileAlt.tsx

import React from 'react';
import { RemoteData, isNotAsked, isLoading, isFailure, isSuccess } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileAltProps {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfileAlt: React.FC<UserProfileAltProps> = ({ userData, onRetry }) => {
  if (isNotAsked(userData)) {
    return <div>Click fetch to load user data</div>;
  }

  if (isLoading(userData)) {
    return <div className="spinner">Loading...</div>;
  }

  if (isFailure(userData)) {
    return (
      <div className="error">
        <p>Error: {userData.error.message}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }

  if (isSuccess(userData)) {
    return (
      <div className="user-profile">
        <h2>{userData.data.name}</h2>
        <p>Email: {userData.data.email}</p>
        <p>ID: {userData.data.id}</p>
      </div>
    );
  }

  // TypeScript ensures this is unreachable
  const _exhaustiveCheck: never = userData;
  return _exhaustiveCheck;
};
```

## Usage with Redux

### State Definition

```typescript
// src/store/users/types.ts

import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  currentUser: RemoteData<Error, User>;
  userList: RemoteData<Error, User[]>;
}
```

### Actions

```typescript
// src/store/users/actions.ts

import { User } from './types';

export const FETCH_USER_REQUEST = 'users/FETCH_USER_REQUEST' as const;
export const FETCH_USER_SUCCESS = 'users/FETCH_USER_SUCCESS' as const;
export const FETCH_USER_FAILURE = 'users/FETCH_USER_FAILURE' as const;
export const FETCH_USER_RESET = 'users/FETCH_USER_RESET' as const;

export const fetchUserRequest = (userId: number) => ({
  type: FETCH_USER_REQUEST,
  payload: userId,
});

export const fetchUserSuccess = (user: User) => ({
  type: FETCH_USER_SUCCESS,
  payload: user,
});

export const fetchUserFailure = (error: Error) => ({
  type: FETCH_USER_FAILURE,
  payload: error,
});

export const fetchUserReset = () => ({
  type: FETCH_USER_RESET,
});

export type UserAction =
  | ReturnType<typeof fetchUserRequest>
  | ReturnType<typeof fetchUserSuccess>
  | ReturnType<typeof fetchUserFailure>
  | ReturnType<typeof fetchUserReset>;
```

### Reducer

```typescript
// src/store/users/reducer.ts

import { Reducer } from 'redux';
import { UsersState } from './types';
import { UserAction, FETCH_USER_REQUEST, FETCH_USER_SUCCESS, FETCH_USER_FAILURE, FETCH_USER_RESET } from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UsersState = {
  currentUser: notAsked(),
  userList: notAsked(),
};

export const usersReducer: Reducer<UsersState, UserAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        currentUser: loading(),
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        currentUser: success(action.payload),
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        currentUser: failure(action.payload),
      };
    case FETCH_USER_RESET:
      return {
        ...state,
        currentUser: notAsked(),
      };
    default:
      return state;
  }
};
```

### Async Action Creator (Thunk)

```typescript
// src/store/users/thunks.ts

import { ThunkAction } from 'redux-thunk';
import { RootState } from '../rootReducer';
import { UserAction, fetchUserRequest, fetchUserSuccess, fetchUserFailure } from './actions';
import { User } from './types';

type UserThunk = ThunkAction<void, RootState, unknown, UserAction>;

export const fetchUser = (userId: number): UserThunk => async (dispatch) => {
  dispatch(fetchUserRequest(userId));

  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user: User = await response.json();
    dispatch(fetchUserSuccess(user));
  } catch (error) {
    const errorObject = error instanceof Error ? error : new Error('Unknown error occurred');
    dispatch(fetchUserFailure(errorObject));
  }
};
```

### Selectors

```typescript
// src/store/users/selectors.ts

import { RootState } from '../rootReducer';
import { RemoteData, isSuccess, getOrElse } from '../../types/remote-data';
import { User } from './types';

export const selectCurrentUser = (state: RootState): RemoteData<Error, User> =>
  state.users.currentUser;

export const selectCurrentUserData = (state: RootState): User | null => {
  const userData = selectCurrentUser(state);
  return isSuccess(userData) ? userData.data : null;
};

export const selectIsUserLoading = (state: RootState): boolean =>
  selectCurrentUser(state).type === 'LOADING';

export const selectUserError = (state: RootState): Error | null => {
  const userData = selectCurrentUser(state);
  return userData.type === 'FAILURE' ? userData.error : null;
};
```

### Connected Component

```typescript
// src/containers/UserProfileContainer.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserProfile } from '../components/UserProfile';
import { fetchUser } from '../store/users/thunks';
import { selectCurrentUser } from '../store/users/selectors';

interface UserProfileContainerProps {
  userId: number;
}

export const UserProfileContainer: React.FC<UserProfileContainerProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector(selectCurrentUser);

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [dispatch, userId]);

  const handleRetry = () => {
    dispatch(fetchUser(userId));
  };

  return <UserProfile userData={userData} onRetry={handleRetry} />;
};
```

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
// src/utils/remote-data-helpers.ts

import { RemoteData, isSuccess, loading, failure, success, notAsked } from '../types/remote-data';

export const combine2 = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (rd1.type === 'NOT_ASKED' || rd2.type === 'NOT_ASKED') {
    return notAsked();
  }
  if (rd1.type === 'LOADING' || rd2.type === 'LOADING') {
    return loading();
  }
  if (rd1.type === 'FAILURE') {
    return failure(rd1.error);
  }
  if (rd2.type === 'FAILURE') {
    return failure(rd2.error);
  }
  return success([rd1.data, rd2.data]);
};

export const combine3 = <E, D1, D2, D3>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>,
  rd3: RemoteData<E, D3>
): RemoteData<E, [D1, D2, D3]> => {
  const combined = combine2(rd1, rd2);
  if (!isSuccess(combined)) {
    return combined as RemoteData<E, [D1, D2, D3]>;
  }
  if (rd3.type === 'NOT_ASKED') {
    return notAsked();
  }
  if (rd3.type === 'LOADING') {
    return loading();
  }
  if (rd3.type === 'FAILURE') {
    return failure(rd3.error);
  }
  return success([...combined.data, rd3.data]);
};
```

### Refreshable Data

```typescript
// src/types/refreshable-data.ts

import { RemoteData } from './remote-data';

export type RefreshableData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'REFRESHING'; data: D }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };

export const refreshing = <D>(data: D): RefreshableData<never, D> => ({
  type: 'REFRESHING',
  data,
});

export const isRefreshing = <E, D>(
  rd: RefreshableData<E, D>
): rd is { type: 'REFRESHING'; data: D } => rd.type === 'REFRESHING';

export const toRefreshable = <E, D>(
  rd: RemoteData<E, D>,
  isRefreshing: boolean
): RefreshableData<E, D> => {
  if (isRefreshing && rd.type === 'SUCCESS') {
    return { type: 'REFRESHING', data: rd.data };
  }
  return rd;
};
```

### Paginated Data

```typescript
// src/types/paginated-data.ts

import { RemoteData } from './remote-data';

export interface PaginatedData<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export interface PaginatedState<E, T> {
  data: RemoteData<E, PaginatedData<T>>;
  loadingMore: boolean;
}

export const createEmptyPaginatedData = <T>(): PaginatedData<T> => ({
  items: [],
  page: 0,
  pageSize: 10,
  total: 0,
  hasMore: false,
});

export const appendPage = <T>(
  current: PaginatedData<T>,
  newItems: T[],
  total: number
): PaginatedData<T> => {
  const allItems = [...current.items, ...newItems];
  return {
    items: allItems,
    page: current.page + 1,
    pageSize: current.pageSize,
    total,
    hasMore: allItems.length < total,
  };
};
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Clarity**: Intent is clear from the type structure
4. **Composability**: Easy to combine and transform remote data
5. **Maintainability**: Changes to the ADT are caught at compile time

## Best Practices

1. Always use the constructor functions (`notAsked()`, `loading()`, etc.)
2. Prefer `fold` for rendering logic
3. Use type guards when you need early returns
4. Keep error types specific (don't just use `Error`)
5. Consider using a library like `fp-ts` for more advanced functional patterns

## Resources

- [Elm RemoteData](https://package.elm-lang.org/packages/krisajenkins/remotedata/latest/)
- [fp-ts Remote Data](https://gcanti.github.io/fp-ts/modules/RemoteData.ts.html)
- [TypeScript Discriminated Unions](https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions)
