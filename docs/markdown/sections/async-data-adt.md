# Modelling Async Data with ADT

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [ADT Solution](#adt-solution)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to need to represent different states: initial/idle, loading, success, and error. Using Algebraic Data Types (ADT) provides a type-safe way to model these states and eliminates impossible states.

## The Problem

A naive approach might look like this:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several problems:
- It allows impossible states (e.g., `loading: true` with `data` present)
- No compile-time guarantees about which fields are available
- Easy to forget to check all conditions

## ADT Solution

Using discriminated unions (ADT), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };
```

## Implementation

### Basic Type Definition

```typescript
// types.ts
export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };

// Convenience type for common error handling
export type AsyncData<D> = RemoteData<Error, D>;
```

### Constructor Functions

```typescript
// remote-data.ts
import { RemoteData } from './types';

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
```

### Helper Functions

```typescript
// remote-data-helpers.ts
import { RemoteData } from './types';

export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NotAsked' } =>
  rd.type === 'NotAsked';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Loading' } =>
  rd.type === 'Loading';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Success'; data: D } =>
  rd.type === 'Success';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Failure'; error: E } =>
  rd.type === 'Failure';

export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(rd)) {
    return { type: 'Success', data: fn(rd.data) };
  }
  return rd as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  rd: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(rd)) {
    return { type: 'Failure', error: fn(rd.error) };
  }
  return rd as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D => {
  if (isSuccess(rd)) {
    return rd.data;
  }
  return defaultValue;
};

export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (rd.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Success':
      return handlers.success(rd.data);
    case 'Failure':
      return handlers.failure(rd.error);
  }
};
```

## Usage Examples

### In Redux State

```typescript
// state.ts
import { RemoteData } from './types';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AppState {
  user: RemoteData<Error, User>;
  posts: RemoteData<Error, Post[]>;
}

const initialState: AppState = {
  user: { type: 'NotAsked' },
  posts: { type: 'NotAsked' },
};
```

### In Redux Actions

```typescript
// actions.ts
import { RemoteData } from './types';
import { loading, success, failure } from './remote-data';

const FETCH_USER_START = 'FETCH_USER_START';
const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

interface FetchUserStartAction {
  type: typeof FETCH_USER_START;
}

interface FetchUserSuccessAction {
  type: typeof FETCH_USER_SUCCESS;
  payload: User;
}

interface FetchUserFailureAction {
  type: typeof FETCH_USER_FAILURE;
  payload: Error;
}

type UserAction = FetchUserStartAction | FetchUserSuccessAction | FetchUserFailureAction;

export const fetchUserStart = (): FetchUserStartAction => ({
  type: FETCH_USER_START,
});

export const fetchUserSuccess = (user: User): FetchUserSuccessAction => ({
  type: FETCH_USER_SUCCESS,
  payload: user,
});

export const fetchUserFailure = (error: Error): FetchUserFailureAction => ({
  type: FETCH_USER_FAILURE,
  payload: error,
});
```

### In Redux Reducer

```typescript
// reducer.ts
import { RemoteData } from './types';
import { loading, success, failure, notAsked } from './remote-data';

const userReducer = (
  state: RemoteData<Error, User> = notAsked(),
  action: UserAction
): RemoteData<Error, User> => {
  switch (action.type) {
    case FETCH_USER_START:
      return loading();
    case FETCH_USER_SUCCESS:
      return success(action.payload);
    case FETCH_USER_FAILURE:
      return failure(action.payload);
    default:
      return state;
  }
};
```

### In React Components

```typescript
// UserProfile.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { fold } from './remote-data-helpers';
import { RemoteData } from './types';

interface Props {
  userId: string;
}

const UserProfile: React.FC<Props> = ({ userId }) => {
  const user = useSelector((state: AppState) => state.user);

  return fold(user, {
    notAsked: () => <div>Click to load user</div>,
    loading: () => <div>Loading user...</div>,
    success: (userData) => (
      <div>
        <h1>{userData.name}</h1>
        <p>{userData.email}</p>
      </div>
    ),
    failure: (error) => <div>Error: {error.message}</div>,
  });
};

export default UserProfile;
```

### Alternative Component Pattern

```typescript
// UserProfileSwitch.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RemoteData } from './types';

const UserProfileSwitch: React.FC = () => {
  const user = useSelector((state: AppState) => state.user);

  switch (user.type) {
    case 'NotAsked':
      return <div>Click to load user</div>;
    case 'Loading':
      return <div>Loading user...</div>;
    case 'Success':
      return (
        <div>
          <h1>{user.data.name}</h1>
          <p>{user.data.email}</p>
        </div>
      );
    case 'Failure':
      return <div>Error: {user.error.message}</div>;
  }
};

export default UserProfileSwitch;
```

### With Async Thunks

```typescript
// thunks.ts
import { Dispatch } from 'redux';
import { fetchUserStart, fetchUserSuccess, fetchUserFailure } from './actions';

export const fetchUser = (userId: string) => async (dispatch: Dispatch) => {
  dispatch(fetchUserStart());
  
  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user = await response.json();
    dispatch(fetchUserSuccess(user));
  } catch (error) {
    dispatch(fetchUserFailure(error instanceof Error ? error : new Error('Unknown error')));
  }
};
```

### Custom Hook Pattern

```typescript
// useRemoteData.ts
import { useMemo } from 'react';
import { RemoteData } from './types';
import { isNotAsked, isLoading, isSuccess, isFailure } from './remote-data-helpers';

interface RemoteDataState<E, D> {
  isNotAsked: boolean;
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  data: D | undefined;
  error: E | undefined;
}

export const useRemoteData = <E, D>(rd: RemoteData<E, D>): RemoteDataState<E, D> => {
  return useMemo(
    () => ({
      isNotAsked: isNotAsked(rd),
      isLoading: isLoading(rd),
      isSuccess: isSuccess(rd),
      isFailure: isFailure(rd),
      data: isSuccess(rd) ? rd.data : undefined,
      error: isFailure(rd) ? rd.error : undefined,
    }),
    [rd]
  );
};

// Usage in component
const UserComponent: React.FC = () => {
  const user = useSelector((state: AppState) => state.user);
  const { isLoading, isSuccess, isFailure, data, error } = useRemoteData(user);

  if (isLoading) return <div>Loading...</div>;
  if (isFailure) return <div>Error: {error?.message}</div>;
  if (isSuccess) return <div>Welcome, {data?.name}!</div>;
  return <div>Not loaded</div>;
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **No Impossible States**: Can't have `loading: true` with `data` present
3. **Exhaustive Checking**: Compiler warns if you miss a case
4. **Clear Intent**: Code explicitly shows what state you're handling
5. **Composability**: Easy to transform and combine async data
6. **Testability**: Each state is easy to construct and test

### Comparison

**Before (Problematic):**
```typescript
if (state.loading) {
  return <Spinner />;
}
if (state.error) {
  return <Error error={state.error} />;
}
if (state.data) {
  return <Data data={state.data} />;
}
// What if none are true? Forgot to handle!
```

**After (Type-Safe):**
```typescript
switch (state.type) {
  case 'NotAsked': return <Initial />;
  case 'Loading': return <Spinner />;
  case 'Failure': return <Error error={state.error} />;
  case 'Success': return <Data data={state.data} />;
  // TypeScript ensures all cases are covered!
}
```

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
// combine.ts
import { RemoteData } from './types';
import { loading, success, failure } from './remote-data';
import { isSuccess, isFailure, isLoading } from './remote-data-helpers';

export const combine2 = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isFailure(rd1)) return rd1;
  if (isFailure(rd2)) return rd2;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return { type: 'NotAsked' };
};

// Usage
const userAndPosts = combine2(state.user, state.posts);
```

### Sequence Multiple Remote Data

```typescript
export const sequence = <E, D>(
  rds: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const failure = rds.find(isFailure);
  if (failure) return failure as RemoteData<E, D[]>;
  
  if (rds.some(isLoading)) return loading();
  
  if (rds.every(isSuccess)) {
    return success(rds.map(rd => (rd as { type: 'Success'; data: D }).data));
  }
  
  return { type: 'NotAsked' };
};
```

This ADT approach provides a robust, type-safe way to handle async data in React and Redux applications, eliminating entire classes of bugs and making code more maintainable.
