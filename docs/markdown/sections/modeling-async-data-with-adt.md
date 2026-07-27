# Modelling Async Data with ADT

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations.

## The Problem

Async data typically has four states:
- **Not Asked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

Without proper modeling, you might use nullable types or boolean flags, which can lead to invalid states and runtime errors.

## Solution: RemoteData ADT

### Basic Implementation

```typescript
// remote-data.ts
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
    onNotAsked: () => R;
    onLoading: () => R;
    onSuccess: (data: D) => R;
    onFailure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Success':
      return handlers.onSuccess(remoteData.data);
    case 'Failure':
      return handlers.onFailure(remoteData.error);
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
// types.ts
import { RemoteData } from './remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AppState {
  users: RemoteData<string, User[]>;
  currentUser: RemoteData<string, User>;
}
```

#### Actions

```typescript
// actions.ts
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
// reducer.ts
import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { AppState } from './types';
import { notAsked, loading, success, failure } from './remote-data';

type Action = ActionType<typeof actions>;

const initialState: AppState = {
  users: notAsked(),
  currentUser: notAsked(),
};

export const reducer = (state = initialState, action: Action): AppState => {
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

### Usage in React Components

#### With Pattern Matching

```typescript
// UserList.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from './types';
import { fold } from './remote-data';

export const UserList: React.FC = () => {
  const users = useSelector((state: AppState) => state.users);

  return fold(users, {
    onNotAsked: () => <div>Click the button to load users</div>,
    onLoading: () => <div>Loading users...</div>,
    onSuccess: (data) => (
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    ),
    onFailure: (error) => <div>Error: {error}</div>,
  });
};
```

#### With Type Guards

```typescript
// UserListAlt.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from './types';
import { isNotAsked, isLoading, isSuccess, isFailure } from './remote-data';

export const UserListAlt: React.FC = () => {
  const users = useSelector((state: AppState) => state.users);

  if (isNotAsked(users)) {
    return <div>Click the button to load users</div>;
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

  return null;
};
```

### Advanced: Combining Multiple Remote Data

```typescript
// combine-remote-data.ts
import { RemoteData, isSuccess, loading, success, failure } from './remote-data';

export const combineRemoteData = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  
  // If either is loading, the combined state is loading
  if (rd1.type === 'Loading' || rd2.type === 'Loading') {
    return loading();
  }
  
  // If either failed, return the first failure
  if (rd1.type === 'Failure') {
    return failure(rd1.error);
  }
  
  if (rd2.type === 'Failure') {
    return failure(rd2.error);
  }
  
  // Otherwise, not asked
  return { type: 'NotAsked' };
};
```

### Usage with Async Thunks

```typescript
// thunks.ts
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

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **No Invalid States**: Impossible to have both loading and error at the same time
3. **Explicit State Management**: Clear representation of async operations
4. **Composability**: Easy to combine and transform remote data
5. **Better UX**: Forces you to handle all states, improving user experience

## Best Practices

1. Always use the constructor functions (`notAsked()`, `loading()`, etc.)
2. Use `fold` or type guards for pattern matching
3. Initialize state with `notAsked()` rather than `loading()`
4. Keep error types consistent across your application
5. Consider using a library like `@devexperts/remote-data-ts` for production use

## Related Patterns

- **Option/Maybe**: For nullable values
- **Either**: For operations that can fail
- **Task**: For async operations with cancellation

## Further Reading

- [How Elm Slays a UI Antipattern](http://blog.jenkster.com/2016/06/how-elm-slays-a-ui-antipattern.html)
- [Slaying a UI Antipattern with TypeScript](https://medium.com/@gcanti/slaying-a-ui-antipattern-with-typescript-e4b0c3b8e4f7)
- [remote-data-ts library](https://github.com/devexperts/remote-data-ts)
