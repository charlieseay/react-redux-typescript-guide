# Modelling Async Data with Algebraic Data Types (ADT)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model all possible states explicitly. Using Algebraic Data Types (ADT) helps prevent runtime errors and makes state management more predictable.

## The Problem

Typically, async data is modeled with multiple boolean flags:

```typescript
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- Allows invalid states (e.g., `loading: true` with `data` present)
- Requires multiple null checks
- Makes it easy to forget handling edge cases

## The Solution: ADT Pattern

Model async data as a discriminated union with explicit states:

```typescript
type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };
```

## Implementation

### Type Definition

```typescript
// types/async-data.ts
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Helper constructors
export const AsyncData = {
  notAsked: <T, E = Error>(): AsyncData<T, E> => ({ type: 'NotAsked' }),
  loading: <T, E = Error>(): AsyncData<T, E> => ({ type: 'Loading' }),
  success: <T, E = Error>(data: T): AsyncData<T, E> => ({ type: 'Success', data }),
  failure: <T, E = Error>(error: E): AsyncData<T, E> => ({ type: 'Failure', error }),
};

// Type guards
export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'Success'; data: T } =>
  data.type === 'Success';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';
```

### Redux State Example

```typescript
// store/users/types.ts
import { AsyncData } from '../../types/async-data';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UsersState {
  users: AsyncData<User[]>;
  selectedUser: AsyncData<User>;
}

export const initialState: UsersState = {
  users: AsyncData.notAsked(),
  selectedUser: AsyncData.notAsked(),
};
```

### Redux Actions

```typescript
// store/users/actions.ts
import { User } from './types';

export const FETCH_USERS_REQUEST = 'users/FETCH_USERS_REQUEST' as const;
export const FETCH_USERS_SUCCESS = 'users/FETCH_USERS_SUCCESS' as const;
export const FETCH_USERS_FAILURE = 'users/FETCH_USERS_FAILURE' as const;

export const fetchUsersRequest = () => ({
  type: FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]) => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: Error) => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});

export type UsersAction =
  | ReturnType<typeof fetchUsersRequest>
  | ReturnType<typeof fetchUsersSuccess>
  | ReturnType<typeof fetchUsersFailure>;
```

### Redux Reducer

```typescript
// store/users/reducer.ts
import { AsyncData } from '../../types/async-data';
import { UsersState, initialState } from './types';
import {
  UsersAction,
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
} from './actions';

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        users: AsyncData.loading(),
      };
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: AsyncData.success(action.payload),
      };
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        users: AsyncData.failure(action.payload),
      };
    default:
      return state;
  }
};
```

### React Component Usage

```typescript
// components/UsersList.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AsyncData, isNotAsked, isLoading, isSuccess, isFailure } from '../types/async-data';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { User } from '../store/users/types';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    if (isNotAsked(users)) {
      dispatch(fetchUsersRequest());
    }
  }, [dispatch, users]);

  // Pattern matching approach
  switch (users.type) {
    case 'NotAsked':
      return <div>Click to load users</div>;
    case 'Loading':
      return <div>Loading users...</div>;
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
    case 'Failure':
      return <div>Error: {users.error.message}</div>;
  }
};
```

### Alternative: Render Props Pattern

```typescript
// components/AsyncDataRenderer.tsx
import React from 'react';
import { AsyncData } from '../types/async-data';

interface AsyncDataRendererProps<T, E = Error> {
  data: AsyncData<T, E>;
  notAsked?: () => React.ReactNode;
  loading?: () => React.ReactNode;
  success: (data: T) => React.ReactNode;
  failure?: (error: E) => React.ReactNode;
}

export function AsyncDataRenderer<T, E = Error>({
  data,
  notAsked = () => null,
  loading = () => <div>Loading...</div>,
  success,
  failure = (error) => <div>Error: {String(error)}</div>,
}: AsyncDataRendererProps<T, E>): React.ReactElement | null {
  switch (data.type) {
    case 'NotAsked':
      return <>{notAsked()}</>;
    case 'Loading':
      return <>{loading()}</>;
    case 'Success':
      return <>{success(data.data)}</>;
    case 'Failure':
      return <>{failure(data.error)}</>;
  }
}

// Usage
export const UsersListWithRenderer: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <AsyncDataRenderer
      data={users}
      notAsked={() => <div>No data loaded yet</div>}
      loading={() => <div className="spinner">Loading...</div>}
      success={(data) => (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
      failure={(error) => <div className="error">Failed: {error.message}</div>}
    />
  );
};
```

### Utility Functions

```typescript
// types/async-data-utils.ts
import { AsyncData } from './async-data';

// Map over successful data
export const mapAsyncData = <T, U, E = Error>(
  data: AsyncData<T, E>,
  fn: (value: T) => U
): AsyncData<U, E> => {
  if (data.type === 'Success') {
    return { type: 'Success', data: fn(data.data) };
  }
  return data as AsyncData<U, E>;
};

// Chain async operations
export const chainAsyncData = <T, U, E = Error>(
  data: AsyncData<T, E>,
  fn: (value: T) => AsyncData<U, E>
): AsyncData<U, E> => {
  if (data.type === 'Success') {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};

// Get data with default value
export const getOrElse = <T, E = Error>(
  data: AsyncData<T, E>,
  defaultValue: T
): T => {
  return data.type === 'Success' ? data.data : defaultValue;
};

// Fold/match pattern
export const foldAsyncData = <T, E, R>(
  data: AsyncData<T, E>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: T) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (data.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Success':
      return handlers.success(data.data);
    case 'Failure':
      return handlers.failure(data.error);
  }
};
```

### Redux Thunk Example

```typescript
// store/users/thunks.ts
import { ThunkAction } from 'redux-thunk';
import { RootState } from '../index';
import { UsersAction, fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { User } from './types';

export const fetchUsers = (): ThunkAction<void, RootState, unknown, UsersAction> => {
  return async (dispatch) => {
    dispatch(fetchUsersRequest());
    
    try {
      const response = await fetch('/api/users');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const users: User[] = await response.json();
      dispatch(fetchUsersSuccess(users));
    } catch (error) {
      dispatch(fetchUsersFailure(error instanceof Error ? error : new Error(String(error))));
    }
  };
};
```

## Benefits

1. **Type Safety**: TypeScript ensures all states are handled
2. **Explicit States**: No invalid state combinations
3. **Better DX**: Autocomplete and type checking guide implementation
4. **Maintainability**: Clear state transitions
5. **Testability**: Easy to test each state independently

## Testing

```typescript
// store/users/reducer.test.ts
import { usersReducer } from './reducer';
import { initialState } from './types';
import { fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { AsyncData } from '../../types/async-data';

describe('usersReducer', () => {
  it('should handle FETCH_USERS_REQUEST', () => {
    const state = usersReducer(initialState, fetchUsersRequest());
    expect(state.users.type).toBe('Loading');
  });

  it('should handle FETCH_USERS_SUCCESS', () => {
    const users = [{ id: '1', name: 'John', email: 'john@example.com' }];
    const state = usersReducer(initialState, fetchUsersSuccess(users));
    
    expect(state.users.type).toBe('Success');
    if (state.users.type === 'Success') {
      expect(state.users.data).toEqual(users);
    }
  });

  it('should handle FETCH_USERS_FAILURE', () => {
    const error = new Error('Network error');
    const state = usersReducer(initialState, fetchUsersFailure(error));
    
    expect(state.users.type).toBe('Failure');
    if (state.users.type === 'Failure') {
      expect(state.users.error).toEqual(error);
    }
  });
});
```

## Advanced: Remote Data with Refresh

```typescript
// types/remote-data.ts
export type RemoteData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Reloading'; data: T }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

export const RemoteData = {
  notAsked: <T, E = Error>(): RemoteData<T, E> => ({ type: 'NotAsked' }),
  loading: <T, E = Error>(): RemoteData<T, E> => ({ type: 'Loading' }),
  reloading: <T, E = Error>(data: T): RemoteData<T, E> => ({ type: 'Reloading', data }),
  success: <T, E = Error>(data: T): RemoteData<T, E> => ({ type: 'Success', data }),
  failure: <T, E = Error>(error: E): RemoteData<T, E> => ({ type: 'Failure', error }),
};
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe approach to handling asynchronous operations in React and Redux applications. This pattern eliminates entire classes of bugs and makes your code more maintainable and easier to reason about.
