# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Solution: RemoteData ADT

### Basic Implementation

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };

// Constructor functions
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

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Success':
      return handlers.success(remoteData.data);
    case 'Failure':
      return handlers.failure(remoteData.error);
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

### Redux Integration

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

```typescript
// src/store/users/reducer.ts

import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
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
    case 'FETCH_USER_REQUEST':
      return {
        ...state,
        selectedUser: loading(),
      };
    case 'FETCH_USER_SUCCESS':
      return {
        ...state,
        selectedUser: success(action.payload),
      };
    case 'FETCH_USER_FAILURE':
      return {
        ...state,
        selectedUser: failure(action.payload),
      };
    default:
      return state;
  }
};
```

```typescript
// src/store/users/actions.ts

import { User } from './types';

export type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string }
  | { type: 'FETCH_USER_REQUEST'; payload: number }
  | { type: 'FETCH_USER_SUCCESS'; payload: User }
  | { type: 'FETCH_USER_FAILURE'; payload: string };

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

export const fetchUserRequest = (id: number): UsersAction => ({
  type: 'FETCH_USER_REQUEST',
  payload: id,
});

export const fetchUserSuccess = (user: User): UsersAction => ({
  type: 'FETCH_USER_SUCCESS',
  payload: user,
});

export const fetchUserFailure = (error: string): UsersAction => ({
  type: 'FETCH_USER_FAILURE',
  payload: error,
});
```

### React Component Usage

```tsx
// src/components/UsersList.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersData, {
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
// src/store/users/thunks.ts

import { Dispatch } from 'redux';
import { UsersAction, fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { User } from './types';

export const fetchUsers = () => async (dispatch: Dispatch<UsersAction>) => {
  dispatch(fetchUsersRequest());
  
  try {
    const response = await fetch('https://api.example.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: User[] = await response.json();
    dispatch(fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    dispatch(fetchUsersFailure(errorMessage));
  }
};

export const fetchUser = (id: number) => async (dispatch: Dispatch<UsersAction>) => {
  dispatch({ type: 'FETCH_USER_REQUEST', payload: id });
  
  try {
    const response = await fetch(`https://api.example.com/users/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user: User = await response.json();
    dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    dispatch({ type: 'FETCH_USER_FAILURE', payload: errorMessage });
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State Management**: No more boolean flags like `isLoading` and `hasError`
3. **Impossible States**: Prevents invalid combinations (e.g., loading and error at the same time)
4. **Better Error Handling**: Forces you to handle error cases
5. **Composability**: Easy to compose and transform async data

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
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return notAsked();
};
```

### Refreshing Data

```typescript
export type RefreshableData<E, D> = RemoteData<E, D> & {
  isRefreshing?: boolean;
};

export const refreshing = <E, D>(
  current: RemoteData<E, D>
): RefreshableData<E, D> => {
  if (isSuccess(current)) {
    return { ...current, isRefreshing: true };
  }
  return loading();
};
```

## Testing

```typescript
// src/types/__tests__/remote-data.test.ts

import {
  notAsked,
  loading,
  success,
  failure,
  isSuccess,
  isFailure,
  fold,
  map,
  getOrElse,
} from '../remote-data';

describe('RemoteData', () => {
  describe('constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success(42);
      expect(result.type).toBe('Success');
      expect(result.data).toBe(42);
    });

    it('should create Failure state', () => {
      const result = failure('error');
      expect(result.type).toBe('Failure');
      expect(result.error).toBe('error');
    });
  });

  describe('type guards', () => {
    it('should identify Success state', () => {
      const result = success(42);
      expect(isSuccess(result)).toBe(true);
    });

    it('should identify Failure state', () => {
      const result = failure('error');
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('fold', () => {
    it('should handle all states', () => {
      const handlers = {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: (data: number) => `success: ${data}`,
        failure: (error: string) => `failure: ${error}`,
      };

      expect(fold(notAsked(), handlers)).toBe('not asked');
      expect(fold(loading(), handlers)).toBe('loading');
      expect(fold(success(42), handlers)).toBe('success: 42');
      expect(fold(failure('error'), handlers)).toBe('failure: error');
    });
  });

  describe('map', () => {
    it('should transform success data', () => {
      const result = map(success(42), (x) => x * 2);
      expect(isSuccess(result) && result.data).toBe(84);
    });

    it('should not transform non-success states', () => {
      expect(map(loading(), (x: number) => x * 2).type).toBe('Loading');
      expect(map(notAsked(), (x: number) => x * 2).type).toBe('NotAsked');
      expect(map(failure('error'), (x: number) => x * 2).type).toBe('Failure');
    });
  });

  describe('getOrElse', () => {
    it('should return data on success', () => {
      expect(getOrElse(success(42), 0)).toBe(42);
    });

    it('should return default value on non-success', () => {
      expect(getOrElse(loading(), 0)).toBe(0);
      expect(getOrElse(notAsked(), 0)).toBe(0);
      expect(getOrElse(failure('error'), 0)).toBe(0);
    });
  });
});
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe approach to handling asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to state management and makes your code more maintainable and easier to reason about.
