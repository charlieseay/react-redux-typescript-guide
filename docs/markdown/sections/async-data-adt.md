# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Integration with Redux](#integration-with-redux)
- [Type Guards](#type-guards)
- [Best Practices](#best-practices)

## Introduction

When working with async data in React and Redux applications, it's common to track loading states, errors, and data. Using Algebraic Data Types (ADTs) provides a type-safe way to model these states and eliminates impossible states.

## The Problem with Boolean Flags

A naive approach using boolean flags:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This allows impossible states like:
- `loading: true` with `data` present
- `loading: false` with both `data` and `error` present
- `error` present while `loading: true`

## ADT Approach

Using discriminated unions (ADTs), we can model async data with mutually exclusive states:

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
```

### Constructor Functions

```typescript
// src/types/remote-data.ts (continued)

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
```

## Type Guards

```typescript
// src/types/remote-data.ts (continued)

export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is NotAsked => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Loading => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Failure<E> => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Success<D> => remoteData.type === 'Success';
```

## Helper Functions

```typescript
// src/types/remote-data.ts (continued)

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
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return defaultValue;
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return null;
};
```

## Usage Examples

### React Component Example

```tsx
// src/components/UserProfile.tsx

import React from 'react';
import { RemoteData, fold } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfile: React.FC<Props> = ({ userData, onRetry }) => {
  return fold(userData, {
    notAsked: () => (
      <div>
        <p>User data not loaded yet.</p>
      </div>
    ),
    loading: () => (
      <div>
        <p>Loading user data...</p>
      </div>
    ),
    failure: (error) => (
      <div>
        <p>Error loading user: {error.message}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    ),
    success: (user) => (
      <div>
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
      </div>
    ),
  });
};
```

### Alternative Pattern Matching

```tsx
// src/components/UserProfile.alternative.tsx

import React from 'react';
import { RemoteData, isNotAsked, isLoading, isFailure, isSuccess } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfile: React.FC<Props> = ({ userData, onRetry }) => {
  if (isNotAsked(userData)) {
    return <div><p>User data not loaded yet.</p></div>;
  }

  if (isLoading(userData)) {
    return <div><p>Loading user data...</p></div>;
  }

  if (isFailure(userData)) {
    return (
      <div>
        <p>Error loading user: {userData.error.message}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }

  if (isSuccess(userData)) {
    return (
      <div>
        <h2>{userData.data.name}</h2>
        <p>Email: {userData.data.email}</p>
      </div>
    );
  }

  // TypeScript ensures exhaustive checking
  const _exhaustiveCheck: never = userData;
  return _exhaustiveCheck;
};
```

## Integration with Redux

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

import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUserRequest = () => action('FETCH_USER_REQUEST');

export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', user);

export const fetchUserFailure = (error: Error) =>
  action('FETCH_USER_FAILURE', error);

export const resetUser = () => action('RESET_USER');
```

### Reducer

```typescript
// src/store/users/reducer.ts

import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { UsersState } from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  currentUser: notAsked(),
  userList: notAsked(),
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUserRequest):
      return {
        ...state,
        currentUser: loading(),
      };

    case getType(actions.fetchUserSuccess):
      return {
        ...state,
        currentUser: success(action.payload),
      };

    case getType(actions.fetchUserFailure):
      return {
        ...state,
        currentUser: failure(action.payload),
      };

    case getType(actions.resetUser):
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

import { Dispatch } from 'redux';
import * as actions from './actions';
import { User } from './types';

export const fetchUser = (userId: number) => async (
  dispatch: Dispatch
) => {
  dispatch(actions.fetchUserRequest());

  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user: User = await response.json();
    dispatch(actions.fetchUserSuccess(user));
  } catch (error) {
    dispatch(actions.fetchUserFailure(
      error instanceof Error ? error : new Error('Unknown error')
    ));
  }
};
```

### Selectors

```typescript
// src/store/users/selectors.ts

import { RootState } from '../types';
import { RemoteData, isSuccess, toNullable } from '../../types/remote-data';
import { User } from './types';

export const selectCurrentUser = (state: RootState): RemoteData<Error, User> =>
  state.users.currentUser;

export const selectCurrentUserData = (state: RootState): User | null =>
  toNullable(state.users.currentUser);

export const selectIsUserLoading = (state: RootState): boolean =>
  state.users.currentUser.type === 'Loading';

export const selectUserError = (state: RootState): Error | null => {
  const user = state.users.currentUser;
  return user.type === 'Failure' ? user.error : null;
};
```

### Connected Component

```tsx
// src/containers/UserProfileContainer.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserProfile } from '../components/UserProfile';
import { selectCurrentUser } from '../store/users/selectors';
import { fetchUser } from '../store/users/thunks';

interface Props {
  userId: number;
}

export const UserProfileContainer: React.FC<Props> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector(selectCurrentUser);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [dispatch, userId]);

  const handleRetry = () => {
    dispatch(fetchUser(userId) as any);
  };

  return <UserProfile userData={userData} onRetry={handleRetry} />;
};
```

## Best Practices

### 1. Always Use Type Guards or Fold

Prefer exhaustive pattern matching to ensure all cases are handled:

```typescript
// Good
const result = fold(remoteData, {
  notAsked: () => 'Not asked',
  loading: () => 'Loading',
  failure: (e) => `Error: ${e.message}`,
  success: (d) => `Data: ${d}`,
});

// Also good
if (isSuccess(remoteData)) {
  // TypeScript knows remoteData.data exists
  console.log(remoteData.data);
}
```

### 2. Compose RemoteData Transformations

```typescript
import { map, getOrElse } from '../types/remote-data';

const userNames = map(userData, (user) => user.name);
const displayName = getOrElse(userNames, 'Anonymous');
```

### 3. Handle All States in UI

Always provide feedback for each state:

```tsx
const renderUser = (userData: RemoteData<Error, User>) => {
  return fold(userData, {
    notAsked: () => <EmptyState />,
    loading: () => <LoadingSpinner />,
    failure: (error) => <ErrorMessage error={error} />,
    success: (user) => <UserDetails user={user} />,
  });
};
```

### 4. Avoid Mixing ADT with Boolean Flags

```typescript
// Bad - mixing approaches
interface BadState {
  user: RemoteData<Error, User>;
  isLoading: boolean; // Redundant!
}

// Good - pure ADT
interface GoodState {
  user: RemoteData<Error, User>;
}
```

### 5. Use Specific Error Types

```typescript
type ApiError = 
  | { type: 'NetworkError'; message: string }
  | { type: 'ValidationError'; fields: string[] }
  | { type: 'AuthError'; reason: string };

type UserData = RemoteData<ApiError, User>;
```

## Advanced Patterns

### Combining Multiple RemoteData

```typescript
// src/types/remote-data.ts (continued)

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

### Usage with React Suspense Pattern

```tsx
import React, { Suspense } from 'react';
import { RemoteData, isSuccess, isFailure } from '../types/remote-data';

const throwPromise = (promise: Promise<any>): never => {
  throw promise;
};

const throwError = (error: Error): never => {
  throw error;
};

export const useSuspenseData = <E extends Error, D>(
  remoteData: RemoteData<E, D>
): D => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  if (isFailure(remoteData)) {
    throwError(remoteData.error);
  }
  // For NotAsked or Loading, you'd need to throw a promise
  // This is a simplified example
  throw new Error('Data not ready');
};
```

## Conclusion

Modelling async data with ADTs provides:

- **Type Safety**: Impossible states are unrepresentable
- **Exhaustive Checking**: TypeScript ensures all cases are handled
- **Better UX**: Forces consideration of all states
- **Maintainability**: Clear, explicit state management
- **Composability**: Easy to transform and combine data

This pattern is especially valuable in large applications where async data flows are complex and error-prone with traditional approaches.
