# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to need to represent different states of data fetching: initial/idle, loading, success, and error states. Using Algebraic Data Types (ADTs) provides a type-safe and elegant solution to model these states.

## The Problem with Boolean Flags

A naive approach might use multiple boolean flags:

```typescript
interface UserState {
  user: User | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}
```

This approach has several problems:
- Invalid states are representable (e.g., `isLoading: true` and `isError: true` simultaneously)
- It's easy to forget to reset flags
- Type safety is compromised (user could be null while isLoading is false)

## ADT Approach

Using a discriminated union (ADT), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };
```

This ensures only valid states are representable.

## Implementation

### Basic RemoteData Type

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
export const map = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => R
): RemoteData<E, R> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, R>;
};

export const mapError = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => R
): RemoteData<R, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<R, D>;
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

export const FETCH_USERS_REQUEST = 'users/FETCH_USERS_REQUEST';
export const FETCH_USERS_SUCCESS = 'users/FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'users/FETCH_USERS_FAILURE';

export const FETCH_USER_REQUEST = 'users/FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'users/FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'users/FETCH_USER_FAILURE';

export const fetchUsersRequest = () => action(FETCH_USERS_REQUEST);
export const fetchUsersSuccess = (users: User[]) =>
  action(FETCH_USERS_SUCCESS, users);
export const fetchUsersFailure = (error: string) =>
  action(FETCH_USERS_FAILURE, error);

export const fetchUserRequest = (id: number) =>
  action(FETCH_USER_REQUEST, id);
export const fetchUserSuccess = (user: User) =>
  action(FETCH_USER_SUCCESS, user);
export const fetchUserFailure = (error: string) =>
  action(FETCH_USER_FAILURE, error);
```

```typescript
// src/store/users/reducer.ts

import { Reducer } from 'redux';
import { UsersState } from './types';
import * as actions from './actions';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

type UsersAction = ReturnType<
  | typeof actions.fetchUsersRequest
  | typeof actions.fetchUsersSuccess
  | typeof actions.fetchUsersFailure
  | typeof actions.fetchUserRequest
  | typeof actions.fetchUserSuccess
  | typeof actions.fetchUserFailure
>;

export const usersReducer: Reducer<UsersState, UsersAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case actions.FETCH_USERS_REQUEST:
      return {
        ...state,
        users: loading(),
      };
    case actions.FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: success(action.payload),
      };
    case actions.FETCH_USERS_FAILURE:
      return {
        ...state,
        users: failure(action.payload),
      };
    case actions.FETCH_USER_REQUEST:
      return {
        ...state,
        selectedUser: loading(),
      };
    case actions.FETCH_USER_SUCCESS:
      return {
        ...state,
        selectedUser: success(action.payload),
      };
    case actions.FETCH_USER_FAILURE:
      return {
        ...state,
        selectedUser: failure(action.payload),
      };
    default:
      return state;
  }
};
```

### React Component Integration

```typescript
// src/components/UsersList.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { fold } from '../types/remote-data';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersRemoteData, {
        onNotAsked: () => <div>Click to load users</div>,
        onLoading: () => <div>Loading users...</div>,
        onSuccess: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
        onFailure: (error) => <div>Error: {error}</div>,
      })}
    </div>
  );
};
```

### Alternative Pattern Matching Approach

```typescript
// src/components/UsersListAlt.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';

export const UsersListAlt: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const renderContent = () => {
    switch (usersRemoteData.type) {
      case 'NotAsked':
        return <div>Click to load users</div>;
      case 'Loading':
        return <div>Loading users...</div>;
      case 'Success':
        return (
          <ul>
            {usersRemoteData.data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        );
      case 'Failure':
        return <div>Error: {usersRemoteData.error}</div>;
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

## Usage Examples

### With Redux Thunk

```typescript
// src/store/users/thunks.ts

import { ThunkAction } from 'redux-thunk';
import { RootState } from '../index';
import { AnyAction } from 'redux';
import * as actions from './actions';
import { User } from './types';

export const fetchUsers = (): ThunkAction<
  void,
  RootState,
  unknown,
  AnyAction
> => async (dispatch) => {
  dispatch(actions.fetchUsersRequest());
  try {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = await response.json();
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
): ThunkAction<void, RootState, unknown, AnyAction> => async (dispatch) => {
  dispatch(actions.fetchUserRequest(id));
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const user: User = await response.json();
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

### With Redux Saga

```typescript
// src/store/users/sagas.ts

import { call, put, takeLatest } from 'redux-saga/effects';
import * as actions from './actions';
import { User } from './types';

function* fetchUsersSaga() {
  try {
    const response: Response = yield call(fetch, '/api/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: User[] = yield call([response, 'json']);
    yield put(actions.fetchUsersSuccess(users));
  } catch (error) {
    yield put(
      actions.fetchUsersFailure(
        error instanceof Error ? error.message : 'Unknown error'
      )
    );
  }
}

function* fetchUserSaga(action: ReturnType<typeof actions.fetchUserRequest>) {
  try {
    const response: Response = yield call(
      fetch,
      `/api/users/${action.payload}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const user: User = yield call([response, 'json']);
    yield put(actions.fetchUserSuccess(user));
  } catch (error) {
    yield put(
      actions.fetchUserFailure(
        error instanceof Error ? error.message : 'Unknown error'
      )
    );
  }
}

export function* usersSaga() {
  yield takeLatest(actions.FETCH_USERS_REQUEST, fetchUsersSaga);
  yield takeLatest(actions.FETCH_USER_REQUEST, fetchUserSaga);
}
```

### Custom Hook

```typescript
// src/hooks/useRemoteData.ts

import { RemoteData, isSuccess, isFailure, isLoading } from '../types/remote-data';

export const useRemoteData = <E, D>(remoteData: RemoteData<E, D>) => {
  return {
    data: isSuccess(remoteData) ? remoteData.data : undefined,
    error: isFailure(remoteData) ? remoteData.error : undefined,
    isLoading: isLoading(remoteData),
    isSuccess: isSuccess(remoteData),
    isFailure: isFailure(remoteData),
  };
};
```

```typescript
// src/components/UsersListWithHook.tsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';
import { useRemoteData } from '../hooks/useRemoteData';

export const UsersListWithHook: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.users);
  const { data: users, error, isLoading } = useRemoteData(usersRemoteData);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (users) {
    return (
      <div>
        <h1>Users</h1>
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return <div>Click to load users</div>;
};
```

## Benefits

1. **Type Safety**: Invalid states are impossible to represent
2. **Exhaustive Pattern Matching**: TypeScript ensures all cases are handled
3. **Clear Intent**: The code explicitly shows what state the data is in
4. **Composability**: Easy to transform and combine remote data
5. **Maintainability**: Changes to the data structure are caught at compile time
6. **No Impossible States**: Can't have `isLoading: true` and `error: 'something'` at the same time
7. **Better Error Handling**: Errors are first-class citizens in the type system
8. **Functional Programming**: Enables functional patterns like map, fold, etc.

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This approach eliminates entire classes of bugs and makes the code more maintainable and easier to reason about.
