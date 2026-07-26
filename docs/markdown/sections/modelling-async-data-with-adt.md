# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage Examples](#usage-examples)
- [Integration with Redux](#integration-with-redux)
- [Benefits](#benefits)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to need to track the state of data fetching operations. A robust approach is to model async data using Algebraic Data Types (ADT), which provides type safety and eliminates impossible states.

## The Problem with Boolean Flags

A naive approach uses multiple boolean flags:

```typescript
interface UserState {
  data: User | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several problems:
- Allows impossible states (e.g., `loading: true` and `error: Error` simultaneously)
- Requires multiple checks in components
- Easy to forget to reset flags
- No compile-time guarantees

## ADT Approach

Using ADTs, we model async data as a discriminated union with four distinct states:

1. **NotAsked** - Initial state, no request made yet
2. **Loading** - Request in progress
3. **Success** - Request completed successfully with data
4. **Failure** - Request failed with error

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { readonly type: 'NotAsked' }
  | { readonly type: 'Loading' }
  | { readonly type: 'Success'; readonly data: D }
  | { readonly type: 'Failure'; readonly error: E };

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
): remoteData is { readonly type: 'NotAsked' } => {
  return remoteData.type === 'NotAsked';
};

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { readonly type: 'Loading' } => {
  return remoteData.type === 'Loading';
};

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { readonly type: 'Success'; readonly data: D } => {
  return remoteData.type === 'Success';
};

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { readonly type: 'Failure'; readonly error: E } => {
  return remoteData.type === 'Failure';
};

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
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Success':
      return patterns.success(remoteData.data);
    case 'Failure':
      return patterns.failure(remoteData.error);
  }
};
```

## Usage Examples

### Example 1: User Profile Component

```typescript
// src/components/UserProfile.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RemoteData, fold } from '../types/remote-data';
import { fetchUser } from '../store/user/actions';
import { RootState } from '../store/types';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userId: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector(
    (state: RootState) => state.user.data
  ) as RemoteData<Error, User>;

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [dispatch, userId]);

  return fold(userData, {
    notAsked: () => (
      <div>
        <button onClick={() => dispatch(fetchUser(userId))}>
          Load User
        </button>
      </div>
    ),
    loading: () => (
      <div className="spinner">
        <p>Loading user profile...</p>
      </div>
    ),
    success: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <button onClick={() => dispatch(fetchUser(userId))}>
          Refresh
        </button>
      </div>
    ),
    failure: (error) => (
      <div className="error">
        <p>Error loading user: {error.message}</p>
        <button onClick={() => dispatch(fetchUser(userId))}>
          Retry
        </button>
      </div>
    ),
  });
};

export default UserProfile;
```

### Example 2: Product List Component

```typescript
// src/components/ProductList.tsx
import React from 'react';
import { RemoteData, isSuccess, isLoading, isFailure } from '../types/remote-data';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface ProductListProps {
  products: RemoteData<string, Product[]>;
  onRetry: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onRetry }) => {
  if (isLoading(products)) {
    return <div>Loading products...</div>;
  }

  if (isFailure(products)) {
    return (
      <div>
        <p>Error: {products.error}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }

  if (isSuccess(products)) {
    return (
      <ul>
        {products.data.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    );
  }

  return <button onClick={onRetry}>Load Products</button>;
};

export default ProductList;
```

## Integration with Redux

### State Definition

```typescript
// src/store/user/types.ts
import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface UserState {
  data: RemoteData<Error, User>;
}

export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

interface FetchUserRequestAction {
  type: typeof FETCH_USER_REQUEST;
  payload: { userId: number };
}

interface FetchUserSuccessAction {
  type: typeof FETCH_USER_SUCCESS;
  payload: User;
}

interface FetchUserFailureAction {
  type: typeof FETCH_USER_FAILURE;
  payload: Error;
}

export type UserActionTypes =
  | FetchUserRequestAction
  | FetchUserSuccessAction
  | FetchUserFailureAction;
```

### Actions

```typescript
// src/store/user/actions.ts
import {
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
  UserActionTypes,
  User,
} from './types';

export const fetchUserRequest = (userId: number): UserActionTypes => ({
  type: FETCH_USER_REQUEST,
  payload: { userId },
});

export const fetchUserSuccess = (user: User): UserActionTypes => ({
  type: FETCH_USER_SUCCESS,
  payload: user,
});

export const fetchUserFailure = (error: Error): UserActionTypes => ({
  type: FETCH_USER_FAILURE,
  payload: error,
});

// Thunk action
export const fetchUser = (userId: number) => {
  return async (dispatch: any) => {
    dispatch(fetchUserRequest(userId));
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const user = await response.json();
      dispatch(fetchUserSuccess(user));
    } catch (error) {
      dispatch(fetchUserFailure(error as Error));
    }
  };
};
```

### Reducer

```typescript
// src/store/user/reducer.ts
import {
  UserState,
  UserActionTypes,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
} from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';

const initialState: UserState = {
  data: notAsked(),
};

export const userReducer = (
  state = initialState,
  action: UserActionTypes
): UserState => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        data: loading(),
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        data: success(action.payload),
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        data: failure(action.payload),
      };
    default:
      return state;
  }
};
```

### Selectors

```typescript
// src/store/user/selectors.ts
import { RootState } from '../types';
import { RemoteData, isSuccess, map } from '../../types/remote-data';
import { User } from './types';

export const selectUserData = (state: RootState): RemoteData<Error, User> => {
  return state.user.data;
};

export const selectUserName = (state: RootState): RemoteData<Error, string> => {
  return map(state.user.data, (user) => user.name);
};

export const selectUserEmail = (state: RootState): string | null => {
  const userData = state.user.data;
  return isSuccess(userData) ? userData.data.email : null;
};
```

## Benefits

### 1. Type Safety
TypeScript ensures you handle all possible states:

```typescript
const renderUser = (userData: RemoteData<Error, User>) => {
  // TypeScript forces you to handle all cases
  switch (userData.type) {
    case 'NotAsked':
      return <div>Not loaded yet</div>;
    case 'Loading':
      return <div>Loading...</div>;
    case 'Success':
      return <div>{userData.data.name}</div>; // data is guaranteed to exist
    case 'Failure':
      return <div>{userData.error.message}</div>; // error is guaranteed to exist
  }
};
```

### 2. Impossible States Eliminated
You can never have:
- Loading and error simultaneously
- Success without data
- Failure without error

### 3. Clear State Transitions
```typescript
// State machine is explicit
notAsked() -> loading() -> success(data) | failure(error)
```

### 4. Composability
```typescript
const userName = map(userData, user => user.name);
const userAge = map(userData, user => user.age);
```

### 5. Testability
```typescript
// Easy to test all states
const testCases = [
  { state: notAsked(), expected: 'Not loaded' },
  { state: loading(), expected: 'Loading...' },
  { state: success(mockUser), expected: 'John Doe' },
  { state: failure(new Error('Failed')), expected: 'Error: Failed' },
];
```

## Advanced Patterns

### Combining Multiple Remote Data

```typescript
// src/utils/remote-data-combinators.ts
import { RemoteData, isSuccess, loading, success, failure } from '../types/remote-data';

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];
  
  for (const rd of remoteDataList) {
    if (rd.type === 'Loading') {
      return loading();
    }
    if (rd.type === 'Failure') {
      return failure(rd.error);
    }
    if (rd.type === 'NotAsked') {
      return { type: 'NotAsked' };
    }
    if (isSuccess(rd)) {
      results.push(rd.data);
    }
  }
  
  return success(results);
};

export const combine = <E, A, B>(
  rdA: RemoteData<E, A>,
  rdB: RemoteData<E, B>
): RemoteData<E, [A, B]> => {
  if (rdA.type === 'Loading' || rdB.type === 'Loading') {
    return loading();
  }
  if (rdA.type === 'Failure') {
    return failure(rdA.error);
  }
  if (rdB.type === 'Failure') {
    return failure(rdB.error);
  }
  if (rdA.type === 'NotAsked' || rdB.type === 'NotAsked') {
    return { type: 'NotAsked' };
  }
  if (isSuccess(rdA) && isSuccess(rdB)) {
    return success([rdA.data, rdB.data]);
  }
  return { type: 'NotAsked' };
};
```

### Usage with React Hooks

```typescript
// src/hooks/useRemoteData.ts
import { useState, useCallback } from 'react';
import { RemoteData, notAsked, loading, success, failure } from '../types/remote-data';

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

---

*This guide demonstrates how to model async data using Algebraic Data Types in TypeScript, providing type safety and eliminating impossible states in your React-Redux applications.*
