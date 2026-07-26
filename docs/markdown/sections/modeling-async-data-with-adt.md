# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: Remote Data ADT](#the-solution-remote-data-adt)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Integration with Redux](#integration-with-redux)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, we often need to represent different states of data fetching: initial state, loading, success, and error. Using Algebraic Data Types (ADTs) provides a type-safe and elegant way to model these states.

## The Problem

A common anti-pattern is to use multiple boolean flags:

```typescript
interface UserState {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- Allows invalid states (e.g., `loading: true` and `error: Error` simultaneously)
- Requires multiple null checks
- Makes it easy to forget handling certain states
- No compile-time guarantees about state consistency

## The Solution: Remote Data ADT

We can model async data using a discriminated union (ADT) with four distinct states:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

## Implementation

### Basic Type Definition

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructor functions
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

## Usage Examples

### Example 1: Basic Usage in a Component

```typescript
import React from 'react';
import { RemoteData, fold } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userData: RemoteData<Error, User>;
}

const UserProfile: React.FC<UserProfileProps> = ({ userData }) => {
  return fold(userData, {
    onNotAsked: () => <div>Click the button to load user data</div>,
    onLoading: () => <div>Loading user data...</div>,
    onFailure: (error) => (
      <div className="error">
        <h3>Error loading user</h3>
        <p>{error.message}</p>
      </div>
    ),
    onSuccess: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    ),
  });
};

export default UserProfile;
```

### Example 2: Using Pattern Matching with Switch

```typescript
import React from 'react';
import { RemoteData } from '../types/remote-data';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface ProductListProps {
  products: RemoteData<string, Product[]>;
  onRetry: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onRetry }) => {
  switch (products.type) {
    case 'NotAsked':
      return (
        <div>
          <p>No products loaded yet</p>
          <button onClick={onRetry}>Load Products</button>
        </div>
      );

    case 'Loading':
      return (
        <div className="spinner-container">
          <div className="spinner" />
          <p>Loading products...</p>
        </div>
      );

    case 'Failure':
      return (
        <div className="error-container">
          <p>Failed to load products: {products.error}</p>
          <button onClick={onRetry}>Retry</button>
        </div>
      );

    case 'Success':
      if (products.data.length === 0) {
        return <p>No products available</p>;
      }
      return (
        <ul className="product-list">
          {products.data.map((product) => (
            <li key={product.id}>
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
            </li>
          ))}
        </ul>
      );
  }
};

export default ProductList;
```

## Integration with Redux

### State Definition

```typescript
import { RemoteData } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersState {
  users: RemoteData<Error, User[]>;
  selectedUser: RemoteData<Error, User>;
}

const initialState: UsersState = {
  users: { type: 'NotAsked' },
  selectedUser: { type: 'NotAsked' },
};
```

### Action Creators

```typescript
import { createAction } from '@reduxjs/toolkit';
import { User } from './types';

export const fetchUsersRequest = createAction('users/fetchRequest');
export const fetchUsersSuccess = createAction<User[]>('users/fetchSuccess');
export const fetchUsersFailure = createAction<Error>('users/fetchFailure');

export const fetchUserRequest = createAction<number>('user/fetchRequest');
export const fetchUserSuccess = createAction<User>('user/fetchSuccess');
export const fetchUserFailure = createAction<Error>('user/fetchFailure');
```

### Reducer

```typescript
import { createReducer } from '@reduxjs/toolkit';
import { notAsked, loading, success, failure } from '../types/remote-data';
import * as actions from './actions';
import { UsersState } from './types';

const initialState: UsersState = {
  users: notAsked(),
  selectedUser: notAsked(),
};

export const usersReducer = createReducer(initialState, (builder) => {
  builder
    // Fetch users
    .addCase(actions.fetchUsersRequest, (state) => {
      state.users = loading();
    })
    .addCase(actions.fetchUsersSuccess, (state, action) => {
      state.users = success(action.payload);
    })
    .addCase(actions.fetchUsersFailure, (state, action) => {
      state.users = failure(action.payload);
    })
    // Fetch single user
    .addCase(actions.fetchUserRequest, (state) => {
      state.selectedUser = loading();
    })
    .addCase(actions.fetchUserSuccess, (state, action) => {
      state.selectedUser = success(action.payload);
    })
    .addCase(actions.fetchUserFailure, (state, action) => {
      state.selectedUser = failure(action.payload);
    });
});
```

### Thunk Actions

```typescript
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
    dispatch(actions.fetchUsersFailure(error as Error));
  }
};

export const fetchUser = (id: number) => async (dispatch: Dispatch) => {
  dispatch(actions.fetchUserRequest(id));
  
  try {
    const response = await fetch(`/api/users/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user: User = await response.json();
    dispatch(actions.fetchUserSuccess(user));
  } catch (error) {
    dispatch(actions.fetchUserFailure(error as Error));
  }
};
```

### Selectors

```typescript
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { isSuccess, getOrElse } from '../types/remote-data';
import { User } from './types';

export const selectUsersRemoteData = (state: RootState) => state.users.users;

export const selectSelectedUserRemoteData = (state: RootState) =>
  state.users.selectedUser;

export const selectUsers = createSelector(
  [selectUsersRemoteData],
  (remoteData) => getOrElse(remoteData, [])
);

export const selectIsUsersLoading = createSelector(
  [selectUsersRemoteData],
  (remoteData) => remoteData.type === 'Loading'
);

export const selectUsersError = createSelector(
  [selectUsersRemoteData],
  (remoteData) => (remoteData.type === 'Failure' ? remoteData.error : null)
);

export const selectHasUsers = createSelector(
  [selectUsersRemoteData],
  (remoteData) => isSuccess(remoteData) && remoteData.data.length > 0
);
```

### Connected Component

```typescript
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold } from '../types/remote-data';
import { fetchUsers } from './thunks';
import { selectUsersRemoteData } from './selectors';

const UsersContainer: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector(selectUsersRemoteData);

  useEffect(() => {
    if (usersData.type === 'NotAsked') {
      dispatch(fetchUsers() as any);
    }
  }, [dispatch, usersData.type]);

  const handleRetry = () => {
    dispatch(fetchUsers() as any);
  };

  return (
    <div className="users-container">
      <h1>Users</h1>
      {fold(usersData, {
        onNotAsked: () => <div>Initializing...</div>,
        onLoading: () => (
          <div className="loading">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        ),
        onFailure: (error) => (
          <div className="error">
            <p>Error: {error.message}</p>
            <button onClick={handleRetry}>Retry</button>
          </div>
        ),
        onSuccess: (users) => (
          <div>
            <p>Found {users.length} users</p>
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  {user.name} - {user.email}
                </li>
              ))}
            </ul>
            <button onClick={handleRetry}>Refresh</button>
          </div>
        ),
      })}
    </div>
  );
};

export default UsersContainer;
```

## Benefits

### 1. Type Safety
The compiler ensures you handle all possible states, preventing runtime errors.

### 2. Impossible States are Impossible
You cannot represent invalid combinations like "loading and error simultaneously".

### 3. Explicit State Handling
Forces developers to consciously handle each state, improving code quality.

### 4. Better Refactoring
Changing the ADT structure will cause compile errors in all places that need updating.

### 5. Self-Documenting Code
The type itself documents all possible states of async data.

### 6. Composability
Utility functions like `map`, `fold`, and `getOrElse` make it easy to work with remote data.

### 7. Testability
Each state can be easily tested in isolation using constructor functions.

## Advanced Patterns

### Combining Multiple Remote Data Sources

```typescript
import { RemoteData, isSuccess, fold } from '../types/remote-data';

interface CombinedData {
  users: User[];
  products: Product[];
}

const combineRemoteData = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (rd1.type === 'NotAsked' || rd2.type === 'NotAsked') {
    return { type: 'NotAsked' };
  }
  if (rd1.type === 'Loading' || rd2.type === 'Loading') {
    return { type: 'Loading' };
  }
  if (rd1.type === 'Failure') {
    return rd1;
  }
  if (rd2.type === 'Failure') {
    return rd2;
  }
  return { type: 'Success', data: [rd1.data, rd2.data] };
};

// Usage
const DashboardComponent: React.FC<{
  users: RemoteData<Error, User[]>;
  products: RemoteData<Error, Product[]>;
}> = ({ users, products }) => {
  const combined = combineRemoteData(users, products);

  return fold(combined, {
    onNotAsked: () => <div>Not loaded</div>,
    onLoading: () => <div>Loading dashboard...</div>,
    onFailure: (error) => <div>Error: {error.message}</div>,
    onSuccess: ([usersData, productsData]) => (
      <div>
        <h2>Users: {usersData.length}</h2>
        <h2>Products: {productsData.length}</h2>
      </div>
    ),
  });
};
```

### Refresh Pattern

```typescript
type RefreshableRemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D }
  | { type: 'Refreshing'; data: D };

export const refreshing = <E, D>(data: D): RefreshableRemoteData<E, D> => ({
  type: 'Refreshing',
  data,
});

// In reducer
.addCase(actions.refreshUsersRequest, (state) => {
  if (state.users.type === 'Success') {
    state.users = { type: 'Refreshing', data: state.users.data };
  } else {
    state.users = loading();
  }
})
```

This comprehensive guide provides a complete, type-safe approach to modeling asynchronous data in React and Redux applications using Algebraic Data Types.
