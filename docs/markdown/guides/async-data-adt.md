# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states your data can be in. Using Algebraic Data Types (ADT) provides a type-safe way to represent async operations.

## The Problem

Async data can be in one of several states:
- **NotAsked**: The request hasn't been made yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

Without proper modeling, you might use multiple boolean flags (`isLoading`, `hasError`) which can lead to impossible states.

## Solution: Remote Data ADT

### TypeScript Implementation

```typescript
// types/remote-data.ts
export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NOT_ASKED',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'LOADING',
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'SUCCESS',
  data,
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'FAILURE',
  error,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NOT_ASKED' } => remoteData.type === 'NOT_ASKED';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'LOADING' } => remoteData.type === 'LOADING';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'SUCCESS'; data: D } => remoteData.type === 'SUCCESS';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'FAILURE'; error: E } => remoteData.type === 'FAILURE';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'SUCCESS':
      return patterns.success(remoteData.data);
    case 'FAILURE':
      return patterns.failure(remoteData.error);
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

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};
```

### Redux Integration Example

```typescript
// store/users/types.ts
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

```typescript
// store/users/reducer.ts
import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UsersState = {
  users: notAsked(),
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
    default:
      return state;
  }
};
```

```typescript
// store/users/actions.ts
import { User } from './types';

export type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string };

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
```

### React Component Example

```typescript
// components/UsersList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsers } from '../store/users/thunks';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersRemoteData, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading users...</div>,
        success: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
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

### Async Thunk Example

```typescript
// store/users/thunks.ts
import { ThunkAction } from 'redux-thunk';
import { RootState } from '../index';
import { UsersAction, fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { User } from './types';

export const fetchUsers = (): ThunkAction<
  void,
  RootState,
  unknown,
  UsersAction
> => async (dispatch) => {
  dispatch(fetchUsersRequest());

  try {
    const response = await fetch('https://api.example.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: User[] = await response.json();
    dispatch(fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch(fetchUsersFailure(errorMessage));
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **No Impossible States**: You can't have `isLoading` and `hasError` both true
3. **Explicit State Modeling**: Clear representation of async operations
4. **Composability**: Easy to combine and transform remote data
5. **Pattern Matching**: Use `fold` for exhaustive case handling

## Advanced Usage

### Combining Multiple Remote Data Sources

```typescript
import { RemoteData, isSuccess, success, loading, failure } from '../types/remote-data';

export const combineRemoteData = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  
  if (rd1.type === 'FAILURE') return rd1 as RemoteData<E, [D1, D2]>;
  if (rd2.type === 'FAILURE') return rd2 as RemoteData<E, [D1, D2]>;
  
  if (rd1.type === 'LOADING' || rd2.type === 'LOADING') {
    return loading();
  }
  
  return { type: 'NOT_ASKED' };
};
```

### Custom Hooks

```typescript
// hooks/useRemoteData.ts
import { useSelector } from 'react-redux';
import { RemoteData, isSuccess, isLoading, isFailure } from '../types/remote-data';

export const useRemoteData = <E, D>(
  selector: (state: any) => RemoteData<E, D>
) => {
  const remoteData = useSelector(selector);
  
  return {
    data: isSuccess(remoteData) ? remoteData.data : undefined,
    error: isFailure(remoteData) ? remoteData.error : undefined,
    isLoading: isLoading(remoteData),
    isSuccess: isSuccess(remoteData),
    isFailure: isFailure(remoteData),
    remoteData,
  };
};
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe approach to handling asynchronous operations in React and Redux applications. This pattern eliminates impossible states and makes your code more maintainable and easier to reason about.
