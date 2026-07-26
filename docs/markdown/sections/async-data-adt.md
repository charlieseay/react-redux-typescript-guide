# Modelling Async Data with ADT

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [ADT Solution](#adt-solution)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to track loading states, errors, and data separately. However, this approach can lead to impossible states and bugs. Algebraic Data Types (ADTs) provide a better solution by modeling async data as a discriminated union.

## The Problem

A typical approach to modeling async data might look like this:

```typescript
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This creates several problems:
- **Impossible states**: `loading: true` with `data` present
- **Unclear semantics**: What does `loading: false, data: null, error: null` mean?
- **Error-prone**: Easy to forget to reset flags when transitioning states

## ADT Solution

Using ADTs, we model async data as a discriminated union with four distinct states:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

This makes impossible states unrepresentable!

## Implementation

### Type Definition

```typescript
// src/types/remote-data.ts
export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructors
export const notAsked = <E = never, D = never>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E = never, D = never>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const failure = <E, D = never>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E = never, D = never>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NotAsked' } =>
  rd.type === 'NotAsked';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Loading' } =>
  rd.type === 'Loading';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Failure'; error: E } =>
  rd.type === 'Failure';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'Success'; data: D } =>
  rd.type === 'Success';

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
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(rd.error);
    case 'Success':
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

export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D => {
  return isSuccess(rd) ? rd.data : defaultValue;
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
// src/store/users/actions.ts
import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);
```

```typescript
// src/store/users/reducer.ts
import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { UsersState } from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';

export type UsersAction = ActionType<typeof actions>;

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

## Usage Examples

### React Component with Pattern Matching

```typescript
// src/components/UserList.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { fold } from '../types/remote-data';

export const UserList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      {fold(users, {
        notAsked: () => <div>Click fetch to load users</div>,
        loading: () => <div>Loading users...</div>,
        failure: (error) => <div className="error">Error: {error}</div>,
        success: (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
      })}
    </div>
  );
};
```

### React Component with Switch Statement

```typescript
// src/components/UserDetails.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export const UserDetails: React.FC = () => {
  const selectedUser = useSelector((state: RootState) => state.users.selectedUser);

  switch (selectedUser.type) {
    case 'NotAsked':
      return <div>Select a user to view details</div>;
    case 'Loading':
      return <div>Loading user details...</div>;
    case 'Failure':
      return <div className="error">Error: {selectedUser.error}</div>;
    case 'Success':
      return (
        <div>
          <h2>{selectedUser.data.name}</h2>
          <p>Email: {selectedUser.data.email}</p>
          <p>ID: {selectedUser.data.id}</p>
        </div>
      );
  }
};
```

### Using Utility Functions

```typescript
// src/components/UserCount.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { map, getOrElse } from '../types/remote-data';

export const UserCount: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  
  // Transform the data inside RemoteData
  const userCount = map(users, (data) => data.length);
  
  // Get the count or default to 0
  const count = getOrElse(userCount, 0);

  return <div>Total users: {count}</div>;
};
```

### Redux Thunk Example

```typescript
// src/store/users/thunks.ts
import { Dispatch } from 'redux';
import * as actions from './actions';
import { User } from './types';

export const fetchUsers = () => async (dispatch: Dispatch) => {
  dispatch(actions.fetchUsersRequest());
  
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = await response.json();
    dispatch(actions.fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch(actions.fetchUsersFailure(errorMessage));
  }
};
```

## Benefits

### Type Safety
TypeScript ensures you handle all possible states. If you forget a case in a switch statement, you'll get a compile-time error.

### No Impossible States
You can't have `loading: true` with `data` present. Each state is mutually exclusive.

### Clear Semantics
The state of your data is always explicit and unambiguous.

### Better Testing
Each state can be tested independently with clear constructors:

```typescript
// tests/components/UserList.test.tsx
import { render, screen } from '@testing-library/react';
import { UserList } from '../UserList';
import { notAsked, loading, failure, success } from '../../types/remote-data';

test('renders not asked state', () => {
  const state = { users: { users: notAsked() } };
  // ... render with state
  expect(screen.getByText(/click fetch/i)).toBeInTheDocument();
});

test('renders loading state', () => {
  const state = { users: { users: loading() } };
  // ... render with state
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});

test('renders error state', () => {
  const state = { users: { users: failure('Network error') } };
  // ... render with state
  expect(screen.getByText(/error: network error/i)).toBeInTheDocument();
});

test('renders success state', () => {
  const users = [{ id: 1, name: 'John', email: 'john@example.com' }];
  const state = { users: { users: success(users) } };
  // ... render with state
  expect(screen.getByText(/john/i)).toBeInTheDocument();
});
```

### Composability
RemoteData can be composed with other functional patterns:

```typescript
import { pipe } from 'fp-ts/function';
import * as RD from './remote-data';

const result = pipe(
  remoteData,
  RD.map(user => user.name),
  RD.map(name => name.toUpperCase()),
  RD.getOrElse('Unknown')
);
```

## Conclusion

Modeling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. By making impossible states unrepresentable, you eliminate entire classes of bugs and make your code more maintainable and easier to reason about.
