# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model all possible states explicitly. Using Algebraic Data Types (ADTs) helps prevent bugs by making impossible states impossible to represent.

## The Problem

A common anti-pattern is to model async data with multiple boolean flags:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- Allows impossible states (e.g., `loading: true` and `error: Error` simultaneously)
- Requires multiple checks in components
- Easy to forget edge cases

## The Solution: ADT Pattern

Model async data as a discriminated union with explicit states:

```typescript
type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };
```

## Implementation

### Basic Type Definition

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NOT_ASKED',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'LOADING',
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'FAILURE',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'SUCCESS',
  data,
});
```

### Helper Functions

```typescript
// src/types/remote-data.ts (continued)

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NOT_ASKED' } =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'LOADING' } =>
  rd.type === 'LOADING';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'FAILURE'; error: E } =>
  rd.type === 'FAILURE';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'SUCCESS'; data: D } =>
  rd.type === 'SUCCESS';

// Utility functions
export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, D2>;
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
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (rd.type) {
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'FAILURE':
      return handlers.failure(rd.error);
    case 'SUCCESS':
      return handlers.success(rd.data);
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
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return { ...state, users: loading() };
    case getType(actions.fetchUsersSuccess):
      return { ...state, users: success(action.payload) };
    case getType(actions.fetchUsersFailure):
      return { ...state, users: failure(action.payload) };
    default:
      return state;
  }
};
```

### React Component

```typescript
// src/components/UsersList.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersData, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading users...</div>,
        failure: (error) => <div className="error">Error: {error}</div>,
        success: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        ),
      })}
    </div>
  );
};
```

### Alternative Component Pattern (Pattern Matching)

```typescript
// src/components/UsersListAlt.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';

export const UsersListAlt: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const renderContent = () => {
    switch (usersData.type) {
      case 'NOT_ASKED':
        return <div>Click to load users</div>;
      case 'LOADING':
        return <div>Loading users...</div>;
      case 'FAILURE':
        return <div className="error">Error: {usersData.error}</div>;
      case 'SUCCESS':
        return (
          <ul>
            {usersData.data.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div>
      <h1>Users</h1>
      {renderContent()}
    </div>
  );
};
```

## Benefits

1. **Type Safety**: TypeScript ensures all states are handled
2. **Explicit States**: No impossible states can be represented
3. **Better Error Handling**: Errors are first-class citizens
4. **Composability**: Easy to transform and combine async data
5. **Testability**: Each state can be tested independently

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
import { RemoteData, isSuccess, loading, success, failure } from '../types/remote-data';

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];
  
  for (const rd of remoteDataList) {
    if (rd.type === 'NOT_ASKED') {
      return { type: 'NOT_ASKED' };
    }
    if (rd.type === 'LOADING') {
      return loading();
    }
    if (rd.type === 'FAILURE') {
      return failure(rd.error);
    }
    results.push(rd.data);
  }
  
  return success(results);
};
```

### Custom Hook

```typescript
// src/hooks/useRemoteData.ts
import { useState, useCallback } from 'react';
import { RemoteData, notAsked, loading, success, failure } from '../types/remote-data';

export const useRemoteData = <E, D>() => {
  const [data, setData] = useState<RemoteData<E, D>>(notAsked());

  const execute = useCallback(async (promise: Promise<D>) => {
    setData(loading());
    try {
      const result = await promise;
      setData(success(result));
      return result;
    } catch (error) {
      setData(failure(error as E));
      throw error;
    }
  }, []);

  const reset = useCallback(() => {
    setData(notAsked());
  }, []);

  return { data, execute, reset };
};
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates entire classes of bugs and makes your code more maintainable and easier to reason about.
