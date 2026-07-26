# Modelling Async Data with ADT

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADT) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked** - Initial state, no request has been made
- **Loading** - Request is in progress
- **Success** - Request completed successfully with data
- **Failure** - Request failed with an error

Without proper modeling, you might use nullable types or boolean flags which can lead to invalid states.

## Solution: RemoteData ADT

### Type Definition

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

// Helper constructors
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

### Usage in Redux

#### State Definition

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

#### Actions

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

#### Reducer

```typescript
// src/store/users/reducer.ts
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
  state = initialState,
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

#### Selectors

```typescript
// src/store/users/selectors.ts
import { RootState } from '../types';
import { RemoteData } from '../../types/remote-data';
import { User } from './types';

export const getUsersRemoteData = (
  state: RootState
): RemoteData<string, User[]> => state.users.users;

export const getUsers = (state: RootState): User[] | null => {
  const remoteData = getUsersRemoteData(state);
  return remoteData.type === 'SUCCESS' ? remoteData.data : null;
};

export const isUsersLoading = (state: RootState): boolean => {
  return getUsersRemoteData(state).type === 'LOADING';
};
```

### Usage in Components

#### With Pattern Matching

```typescript
// src/components/UserList.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { getUsersRemoteData } from '../store/users/selectors';
import { fold } from '../types/remote-data';

export const UserList: React.FC = () => {
  const usersRemoteData = useSelector(getUsersRemoteData);

  return (
    <div>
      {fold(usersRemoteData, {
        notAsked: () => <div>Click fetch to load users</div>,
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
        failure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};
```

#### With Switch Statement

```typescript
// src/components/UserListSwitch.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { getUsersRemoteData } from '../store/users/selectors';

export const UserListSwitch: React.FC = () => {
  const usersRemoteData = useSelector(getUsersRemoteData);

  switch (usersRemoteData.type) {
    case 'NOT_ASKED':
      return <div>Click fetch to load users</div>;
    case 'LOADING':
      return <div>Loading users...</div>;
    case 'SUCCESS':
      return (
        <ul>
          {usersRemoteData.data.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      );
    case 'FAILURE':
      return <div>Error: {usersRemoteData.error}</div>;
  }
};
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **No Invalid States**: Impossible to have both loading and error at the same time
3. **Explicit State Management**: Clear representation of async operations
4. **Composability**: Easy to transform and combine remote data
5. **Better Error Handling**: Errors are first-class citizens

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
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
  return notAsked();
};
```

### Refreshing Data

```typescript
export type RefreshableData<E, D> =
  | RemoteData<E, D>
  | { type: 'REFRESHING'; data: D };

export const refreshing = <E, D>(data: D): RefreshableData<E, D> => ({
  type: 'REFRESHING',
  data,
});
```

## Comparison with Other Approaches

### ❌ Bad: Multiple Boolean Flags

```typescript
interface BadState {
  data: User[] | null;
  loading: boolean;
  error: string | null;
}
// Can represent invalid states: loading=true, error="something", data=[...]
```

### ✅ Good: ADT Approach

```typescript
interface GoodState {
  users: RemoteData<string, User[]>;
}
// Only valid states are representable
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates entire classes of bugs and makes your code more maintainable and easier to reason about.
