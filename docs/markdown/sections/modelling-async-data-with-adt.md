# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model the different states that data can be in. Using Algebraic Data Types (ADTs) provides a type-safe way to represent async operations and their various states.

## The Problem

Async data typically has four states:
- **Not Asked**: The request hasn't been made yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

Without proper typing, it's easy to access data that doesn't exist or forget to handle error cases.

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
// Utility functions for working with RemoteData
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NOT_ASKED' } =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'LOADING' } =>
  rd.type === 'LOADING';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'SUCCESS'; data: D } =>
  rd.type === 'SUCCESS';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'FAILURE'; error: E } =>
  rd.type === 'FAILURE';

// Get data with a default value
export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D =>
  isSuccess(rd) ? rd.data : defaultValue;

// Map over the success value
export const map = <E, D, R>(rd: RemoteData<E, D>, fn: (data: D) => R): RemoteData<E, R> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, R>;
};

// Pattern matching
export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (rd.type) {
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'SUCCESS':
      return patterns.success(rd.data);
    case 'FAILURE':
      return patterns.failure(rd.error);
  }
};
```

## Usage Examples

### In Redux State

```typescript
import { RemoteData, notAsked } from './types/remote-data';

interface User {
  id: string;
  name: string;
  email: string;
}

interface UsersState {
  users: RemoteData<string, User[]>;
}

const initialState: UsersState = {
  users: notAsked(),
};
```

### In Redux Actions

```typescript
import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) => action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) => action('FETCH_USERS_FAILURE', error);
```

### In Redux Reducer

```typescript
import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { loading, success, failure, notAsked } from './types/remote-data';
import { UsersState } from './types';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  users: notAsked(),
};

export const usersReducer = (state = initialState, action: UsersAction): UsersState => {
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

### In React Components

```typescript
import React from 'react';
import { useSelector } from 'react-redux';
import { fold } from './types/remote-data';
import { RootState } from './store';

const UsersList: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  return (
    <div>
      {fold(users, {
        notAsked: () => <div>Click the button to load users</div>,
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
        failure: (error) => <div className="error">Error: {error}</div>,
      })}
    </div>
  );
};

export default UsersList;
```

### Alternative Component Pattern

```typescript
import React from 'react';
import { useSelector } from 'react-redux';
import { isNotAsked, isLoading, isSuccess, isFailure } from './types/remote-data';
import { RootState } from './store';

const UsersListAlt: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);

  if (isNotAsked(users)) {
    return <div>Click the button to load users</div>;
  }

  if (isLoading(users)) {
    return <div>Loading users...</div>;
  }

  if (isFailure(users)) {
    return <div className="error">Error: {users.error}</div>;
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

export default UsersListAlt;
```

### With Redux Thunk

```typescript
import { ThunkAction } from 'redux-thunk';
import { RootState } from './store';
import * as actions from './actions';
import { ActionType } from 'typesafe-actions';

type UsersAction = ActionType<typeof actions>;

export const fetchUsers = (): ThunkAction<void, RootState, unknown, UsersAction> => {
  return async (dispatch) => {
    dispatch(actions.fetchUsersRequest());

    try {
      const response = await fetch('/api/users');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const users = await response.json();
      dispatch(actions.fetchUsersSuccess(users));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      dispatch(actions.fetchUsersFailure(errorMessage));
    }
  };
};
```

### With Redux Saga

```typescript
import { call, put, takeLatest } from 'redux-saga/effects';
import * as actions from './actions';
import { getType } from 'typesafe-actions';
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
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    yield put(actions.fetchUsersFailure(errorMessage));
  }
}

export function* usersSaga() {
  yield takeLatest(getType(actions.fetchUsersRequest), fetchUsersSaga);
}
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Explicit State**: No ambiguity about whether data is loading, loaded, or failed
3. **No Null Checks**: Data only exists in the success state
4. **Composable**: Easy to combine and transform remote data
5. **Maintainable**: Clear patterns for handling async operations

## Advanced: Combining Multiple RemoteData

```typescript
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

## Testing

```typescript
import { notAsked, loading, success, failure, isSuccess, fold } from './remote-data';

describe('RemoteData', () => {
  it('should create notAsked state', () => {
    const rd = notAsked<string, number>();
    expect(rd.type).toBe('NOT_ASKED');
  });

  it('should create loading state', () => {
    const rd = loading<string, number>();
    expect(rd.type).toBe('LOADING');
  });

  it('should create success state with data', () => {
    const rd = success<string, number>(42);
    expect(rd.type).toBe('SUCCESS');
    if (isSuccess(rd)) {
      expect(rd.data).toBe(42);
    }
  });

  it('should create failure state with error', () => {
    const rd = failure<string, number>('Error occurred');
    expect(rd.type).toBe('FAILURE');
  });

  it('should fold over all states', () => {
    const rd = success<string, number>(42);
    const result = fold(rd, {
      notAsked: () => 'not asked',
      loading: () => 'loading',
      success: (data) => `success: ${data}`,
      failure: (error) => `failure: ${error}`,
    });
    expect(result).toBe('success: 42');
  });
});
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates common bugs related to null checks and unhandled states, making your code more reliable and maintainable.
