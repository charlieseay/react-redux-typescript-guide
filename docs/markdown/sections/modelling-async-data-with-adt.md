# Modelling Async Data with ADT

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADT) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: The request hasn't been initiated yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

## Solution: RemoteData ADT

### Basic Implementation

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
```

### Helper Functions

```typescript
// types/remote-data.ts (continued)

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
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'SUCCESS':
      return handlers.success(remoteData.data);
    case 'FAILURE':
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

## Usage Examples

### In Redux State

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

### In Redux Actions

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

### In Redux Reducer

```typescript
// store/users/reducer.ts
import { createReducer } from 'typesafe-actions';
import { UsersState } from './types';
import * as actions from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

export const usersReducer = createReducer(initialState)
  .handleAction(actions.fetchUsersRequest, (state) => ({
    ...state,
    users: loading(),
  }))
  .handleAction(actions.fetchUsersSuccess, (state, action) => ({
    ...state,
    users: success(action.payload),
  }))
  .handleAction(actions.fetchUsersFailure, (state, action) => ({
    ...state,
    users: failure(action.payload),
  }));
```

### In React Components

```tsx
// components/UserList.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { fold } from '../types/remote-data';

export const UserList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      {fold(users, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading users...</div>,
        success: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
        failure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};
```

### Alternative Component Pattern

```tsx
// components/UserListAlternative.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { isNotAsked, isLoading, isSuccess, isFailure } from '../types/remote-data';

export const UserListAlternative: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  if (isNotAsked(users)) {
    return <div>Click to load users</div>;
  }

  if (isLoading(users)) {
    return <div>Loading users...</div>;
  }

  if (isFailure(users)) {
    return <div>Error: {users.error}</div>;
  }

  if (isSuccess(users)) {
    return (
      <ul>
        {users.data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    );
  }

  // TypeScript ensures exhaustive checking
  return null;
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State**: No more `isLoading && data` confusion
3. **No Null/Undefined**: Eliminates null/undefined checks
4. **Composable**: Easy to transform and combine remote data
5. **Testable**: Clear state transitions make testing straightforward

## Advanced: With Redux Toolkit

```typescript
// store/users/slice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { UsersState, User } from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';
import { fetchUsersApi } from '../../api/users';

export const fetchUsers = createAsyncThunk<User[], void, { rejectValue: string }>(
  'users/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchUsersApi();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }
);

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.users = loading();
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = success(action.payload);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.users = failure(action.payload || 'Failed to fetch users');
      });
  },
});

export default usersSlice.reducer;
```

## Testing

```typescript
// store/users/reducer.test.ts
import { usersReducer } from './reducer';
import * as actions from './actions';
import { notAsked, loading, success, failure, isSuccess } from '../../types/remote-data';
import { User } from './types';

describe('usersReducer', () => {
  const initialState = {
    users: notAsked(),
    selectedUser: notAsked(),
  };

  it('should handle fetchUsersRequest', () => {
    const state = usersReducer(initialState, actions.fetchUsersRequest());
    expect(state.users.type).toBe('LOADING');
  });

  it('should handle fetchUsersSuccess', () => {
    const users: User[] = [
      { id: '1', name: 'John', email: 'john@example.com' },
    ];
    const state = usersReducer(initialState, actions.fetchUsersSuccess(users));
    expect(isSuccess(state.users)).toBe(true);
    if (isSuccess(state.users)) {
      expect(state.users.data).toEqual(users);
    }
  });

  it('should handle fetchUsersFailure', () => {
    const error = 'Network error';
    const state = usersReducer(initialState, actions.fetchUsersFailure(error));
    expect(state.users.type).toBe('FAILURE');
  });
});
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe approach to handling asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to loading states and makes your code more maintainable and predictable.
