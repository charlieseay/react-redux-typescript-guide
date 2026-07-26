# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: Remote Data ADT](#the-solution-remote-data-adt)
- [Implementation](#implementation)
- [Usage with React and Redux](#usage-with-react-and-redux)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to encounter scenarios where you need to represent different states of data fetching: not started, loading, success, or failure. Using Algebraic Data Types (ADTs) provides a type-safe and elegant solution to model these states.

## The Problem

A naive approach to modeling async data might look like this:

```ts
interface State {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- **Invalid states**: You can have `loading: true` and `data` present simultaneously
- **Unclear semantics**: What does `data: null, loading: false, error: null` mean?
- **Error-prone**: Easy to forget to reset flags when transitioning between states

## The Solution: Remote Data ADT

The Remote Data pattern (also known as WebData) uses a discriminated union to represent all possible states explicitly:

```ts
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

## Implementation

### Basic Type Definition

```ts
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

```ts
// src/types/remote-data.ts (continued)

export const notAsked = (): NotAsked => ({
  type: 'NotAsked',
});

export const loading = (): Loading => ({
  type: 'Loading',
});

export const failure = <E>(error: E): Failure<E> => ({
  type: 'Failure',
  error,
});

export const success = <D>(data: D): Success<D> => ({
  type: 'Success',
  data,
});
```

### Type Guards

```ts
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

### Utility Functions

```ts
// src/types/remote-data.ts (continued)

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

export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onFailure: (error: E) => R;
    onSuccess: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Failure':
      return handlers.onFailure(remoteData.error);
    case 'Success':
      return handlers.onSuccess(remoteData.data);
  }
};
```

## Usage with React and Redux

### Redux State

```ts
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

### Redux Actions

```ts
// src/store/users/actions.ts

import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);

export const fetchUserRequest = (id: number) =>
  action('FETCH_USER_REQUEST', id);
export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', user);
export const fetchUserFailure = (error: string) =>
  action('FETCH_USER_FAILURE', error);
```

### Redux Reducer

```ts
// src/store/users/reducer.ts

import { ActionType, getType } from 'typesafe-actions';
import * as remoteData from '../../types/remote-data';
import * as actions from './actions';
import { UsersState } from './types';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  users: remoteData.notAsked(),
  selectedUser: remoteData.notAsked(),
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return {
        ...state,
        users: remoteData.loading(),
      };
    case getType(actions.fetchUsersSuccess):
      return {
        ...state,
        users: remoteData.success(action.payload),
      };
    case getType(actions.fetchUsersFailure):
      return {
        ...state,
        users: remoteData.failure(action.payload),
      };
    case getType(actions.fetchUserRequest):
      return {
        ...state,
        selectedUser: remoteData.loading(),
      };
    case getType(actions.fetchUserSuccess):
      return {
        ...state,
        selectedUser: remoteData.success(action.payload),
      };
    case getType(actions.fetchUserFailure):
      return {
        ...state,
        selectedUser: remoteData.failure(action.payload),
      };
    default:
      return state;
  }
};
```

### React Component

```tsx
// src/components/UserList.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as remoteData from '../types/remote-data';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    if (remoteData.isNotAsked(users)) {
      dispatch(fetchUsersRequest());
    }
  }, [dispatch, users]);

  return (
    <div>
      <h1>Users</h1>
      {remoteData.fold(users, {
        onNotAsked: () => <div>Click to load users</div>,
        onLoading: () => <div>Loading...</div>,
        onFailure: (error) => <div className="error">Error: {error}</div>,
        onSuccess: (data) => (
          <ul>
            {data.map((user) => (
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

### Alternative Component Pattern (Switch Statement)

```tsx
// src/components/UserDetail.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUserRequest } from '../store/users/actions';

interface Props {
  userId: number;
}

export const UserDetail: React.FC<Props> = ({ userId }) => {
  const dispatch = useDispatch();
  const selectedUser = useSelector(
    (state: RootState) => state.users.selectedUser
  );

  useEffect(() => {
    dispatch(fetchUserRequest(userId));
  }, [dispatch, userId]);

  switch (selectedUser.type) {
    case 'NotAsked':
      return <div>Not loaded yet</div>;
    case 'Loading':
      return <div>Loading user...</div>;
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

### Redux Thunk Example

```ts
// src/store/users/thunks.ts

import { ThunkAction } from 'redux-thunk';
import { RootState } from '../index';
import * as actions from './actions';
import { ActionType } from 'typesafe-actions';

type UsersAction = ActionType<typeof actions>;

export const fetchUsers = (): ThunkAction<
  void,
  RootState,
  unknown,
  UsersAction
> => async (dispatch) => {
  dispatch(actions.fetchUsersRequest());
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    dispatch(actions.fetchUsersSuccess(users));
  } catch (error) {
    dispatch(
      actions.fetchUsersFailure(
        error instanceof Error ? error.message : 'Unknown error'
      )
    );
  }
};

export const fetchUser = (
  id: number
): ThunkAction<void, RootState, unknown, UsersAction> => async (dispatch) => {
  dispatch(actions.fetchUserRequest(id));
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const user = await response.json();
    dispatch(actions.fetchUserSuccess(user));
  } catch (error) {
    dispatch(
      actions.fetchUserFailure(
        error instanceof Error ? error.message : 'Unknown error'
      )
    );
  }
};
```

## Benefits

### Type Safety
The compiler ensures you handle all possible states:

```ts
const renderUser = (user: RemoteData<string, User>) => {
  switch (user.type) {
    case 'NotAsked':
      return 'Not asked';
    case 'Loading':
      return 'Loading';
    case 'Failure':
      return `Error: ${user.error}`;
    case 'Success':
      return user.data.name;
    // TypeScript will error if you forget a case
  }
};
```

### Impossible States Are Impossible
You can't accidentally create invalid state combinations:

```ts
// ❌ This is impossible with RemoteData
const invalidState = {
  loading: true,
  data: someUser,
  error: someError,
};

// ✅ Only valid states are representable
const validState: RemoteData<string, User> = success(someUser);
```

### Clear Intent
The code clearly expresses what state the data is in:

```ts
if (isSuccess(userData)) {
  // TypeScript knows userData.data exists here
  console.log(userData.data.name);
}
```

### Composability
RemoteData can be easily composed and transformed:

```ts
const userNames = map(users, (userList) =>
  userList.map((user) => user.name)
);

const defaultUsers = getOrElse(users, []);
```

### Refactoring Safety
When you change the data structure, TypeScript will point out all the places that need updating.

---

## Advanced Patterns

### Combining Multiple Remote Data

```ts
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

### Usage in Component

```tsx
import { combine } from '../types/remote-data';

const UserProfile: React.FC<{ userId: number }> = ({ userId }) => {
  const user = useSelector((state: RootState) => state.users.selectedUser);
  const posts = useSelector((state: RootState) => state.posts.userPosts);

  const combined = combine(user, posts);

  return fold(combined, {
    onNotAsked: () => <div>Not loaded</div>,
    onLoading: () => <div>Loading...</div>,
    onFailure: (error) => <div>Error: {error}</div>,
    onSuccess: ([userData, postsData]) => (
      <div>
        <h1>{userData.name}</h1>
        <h2>Posts</h2>
        <ul>
          {postsData.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>
    ),
  });
};
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. It eliminates entire classes of bugs by making invalid states unrepresentable and ensures that all possible states are handled explicitly.
