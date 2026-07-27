# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: ADT Pattern](#the-solution-adt-pattern)
- [Implementation](#implementation)
- [Usage with React Components](#usage-with-react-components)
- [Usage with Redux](#usage-with-redux)
- [Advanced Patterns](#advanced-patterns)

## Introduction

When working with asynchronous data in TypeScript applications, it's common to encounter states like loading, success, and error. Using Algebraic Data Types (ADTs) provides a type-safe way to model these states and eliminates impossible states.

## The Problem

A naive approach to modeling async data might look like this:

```typescript
interface BadAsyncData<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- It allows impossible states (e.g., `loading: true` with `data` present)
- No compile-time guarantees about which fields are available
- Requires runtime checks for every field

## The Solution: ADT Pattern

Using discriminated unions (ADTs), we can model async data more precisely:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

This approach:
- Makes impossible states unrepresentable
- Provides exhaustive type checking
- Makes the code more maintainable and less error-prone

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructors
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(remoteData.error);
    case 'Success':
      return patterns.success(remoteData.data);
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
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};
```

## Usage with React Components

### Functional Component Example

```typescript
// src/components/UserProfile.tsx

import React from 'react';
import { RemoteData, fold } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userData, onRetry }) => {
  return fold(userData, {
    notAsked: () => (
      <div className="user-profile">
        <p>Click to load user data</p>
      </div>
    ),
    loading: () => (
      <div className="user-profile">
        <div className="spinner">Loading...</div>
      </div>
    ),
    failure: (error) => (
      <div className="user-profile error">
        <p>Error: {error.message}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    ),
    success: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    ),
  });
};
```

### Using Switch Statement

```typescript
// src/components/UserList.tsx

import React from 'react';
import { RemoteData } from '../types/remote-data';

interface User {
  id: number;
  name: string;
}

interface UserListProps {
  users: RemoteData<string, User[]>;
}

export const UserList: React.FC<UserListProps> = ({ users }) => {
  switch (users.type) {
    case 'NotAsked':
      return <div>No data requested yet</div>;
    
    case 'Loading':
      return <div>Loading users...</div>;
    
    case 'Failure':
      return <div>Error: {users.error}</div>;
    
    case 'Success':
      return (
        <ul>
          {users.data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      );
  }
};
```

## Usage with Redux

### Action Types

```typescript
// src/store/users/actions.ts

import { RemoteData, notAsked, loading, failure, success } from '../../types/remote-data';

export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE';
export const RESET_USERS = 'RESET_USERS';

interface User {
  id: number;
  name: string;
  email: string;
}

interface FetchUsersRequestAction {
  type: typeof FETCH_USERS_REQUEST;
}

interface FetchUsersSuccessAction {
  type: typeof FETCH_USERS_SUCCESS;
  payload: User[];
}

interface FetchUsersFailureAction {
  type: typeof FETCH_USERS_FAILURE;
  payload: Error;
}

interface ResetUsersAction {
  type: typeof RESET_USERS;
}

export type UsersActionTypes =
  | FetchUsersRequestAction
  | FetchUsersSuccessAction
  | FetchUsersFailureAction
  | ResetUsersAction;

// Action creators
export const fetchUsersRequest = (): FetchUsersRequestAction => ({
  type: FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]): FetchUsersSuccessAction => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: Error): FetchUsersFailureAction => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});

export const resetUsers = (): ResetUsersAction => ({
  type: RESET_USERS,
});
```

### Reducer

```typescript
// src/store/users/reducer.ts

import { RemoteData, notAsked, loading, failure, success } from '../../types/remote-data';
import {
  UsersActionTypes,
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
  RESET_USERS,
} from './actions';

interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  users: RemoteData<Error, User[]>;
}

const initialState: UsersState = {
  users: notAsked(),
};

export const usersReducer = (
  state = initialState,
  action: UsersActionTypes
): UsersState => {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        users: loading(),
      };
    
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: success(action.payload),
      };
    
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        users: failure(action.payload),
      };
    
    case RESET_USERS:
      return {
        ...state,
        users: notAsked(),
      };
    
    default:
      return state;
  }
};
```

### Thunk Action

```typescript
// src/store/users/thunks.ts

import { Dispatch } from 'redux';
import { fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure } from './actions';
import { api } from '../../services/api';

export const fetchUsers = () => {
  return async (dispatch: Dispatch) => {
    dispatch(fetchUsersRequest());
    
    try {
      const users = await api.getUsers();
      dispatch(fetchUsersSuccess(users));
    } catch (error) {
      dispatch(fetchUsersFailure(error as Error));
    }
  };
};
```

### Selectors

```typescript
// src/store/users/selectors.ts

import { RemoteData, isSuccess, isLoading, isFailure } from '../../types/remote-data';
import { UsersState } from './reducer';

interface RootState {
  users: UsersState;
}

export const selectUsers = (state: RootState) => state.users.users;

export const selectUsersData = (state: RootState) => {
  const users = selectUsers(state);
  return isSuccess(users) ? users.data : [];
};

export const selectIsLoadingUsers = (state: RootState) => {
  return isLoading(selectUsers(state));
};

export const selectUsersError = (state: RootState) => {
  const users = selectUsers(state);
  return isFailure(users) ? users.error : null;
};
```

### Connected Component

```typescript
// src/containers/UsersContainer.tsx

import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { UserList } from '../components/UserList';
import { fetchUsers } from '../store/users/thunks';
import { selectUsers } from '../store/users/selectors';
import { RemoteData } from '../types/remote-data';

interface User {
  id: number;
  name: string;
}

interface StateProps {
  users: RemoteData<Error, User[]>;
}

interface DispatchProps {
  fetchUsers: () => void;
}

type Props = StateProps & DispatchProps;

const UsersContainer: React.FC<Props> = ({ users, fetchUsers }) => {
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return <UserList users={users} />;
};

const mapStateToProps = (state: any): StateProps => ({
  users: selectUsers(state),
});

const mapDispatchToProps: DispatchProps = {
  fetchUsers,
};

export default connect(mapStateToProps, mapDispatchToProps)(UsersContainer);
```

## Advanced Patterns

### Combining Multiple RemoteData

```typescript
// src/utils/remote-data-combinators.ts

import { RemoteData, isSuccess, loading, failure, success } from '../types/remote-data';

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];
  
  for (const rd of remoteDataList) {
    switch (rd.type) {
      case 'NotAsked':
        return { type: 'NotAsked' };
      case 'Loading':
        return loading();
      case 'Failure':
        return failure(rd.error);
      case 'Success':
        results.push(rd.data);
        break;
    }
  }
  
  return success(results);
};

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (rd1.type === 'NotAsked' || rd2.type === 'NotAsked') {
    return { type: 'NotAsked' };
  }
  if (rd1.type === 'Loading' || rd2.type === 'Loading') {
    return loading();
  }
  if (rd1.type === 'Failure') {
    return failure(rd1.error);
  }
  if (rd2.type === 'Failure') {
    return failure(rd2.error);
  }
  return success([rd1.data, rd2.data]);
};
```

### Custom Hooks

```typescript
// src/hooks/useRemoteData.ts

import { useState, useCallback } from 'react';
import { RemoteData, notAsked, loading, failure, success } from '../types/remote-data';

export const useRemoteData = <E, D>(
  fetchFn: () => Promise<D>
): [RemoteData<E, D>, () => Promise<void>] => {
  const [data, setData] = useState<RemoteData<E, D>>(notAsked());

  const fetch = useCallback(async () => {
    setData(loading());
    try {
      const result = await fetchFn();
      setData(success(result));
    } catch (error) {
      setData(failure(error as E));
    }
  }, [fetchFn]);

  return [data, fetch];
};
```

### Usage Example

```typescript
// src/components/DataFetcher.tsx

import React, { useEffect } from 'react';
import { useRemoteData } from '../hooks/useRemoteData';
import { fold } from '../types/remote-data';
import { api } from '../services/api';

interface Data {
  id: number;
  value: string;
}

export const DataFetcher: React.FC = () => {
  const [data, fetchData] = useRemoteData<Error, Data>(() => api.getData());

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return fold(data, {
    notAsked: () => <div>Not requested</div>,
    loading: () => <div>Loading...</div>,
    failure: (error) => <div>Error: {error.message}</div>,
    success: (data) => <div>Data: {data.value}</div>,
  });
};
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustive Checking**: TypeScript ensures all cases are handled
3. **Better Error Handling**: Explicit error states
4. **Maintainability**: Clear and predictable state transitions
5. **Composability**: Easy to combine and transform async data

## Conclusion

Using ADTs to model async data provides a robust, type-safe approach to handling asynchronous operations in TypeScript applications. This pattern eliminates entire classes of bugs and makes your code more maintainable and easier to reason about.
