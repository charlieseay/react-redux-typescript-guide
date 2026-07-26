# AsyncData ADT - Algebraic Data Type for Modeling Async Operations

This module provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types (ADT).

## Overview

The `AsyncData` type represents four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with a value
- **Failure**: The operation failed with an error

## Installation

The code is part of the react-redux-typescript-guide repository.

## Usage

### Basic Setup

```typescript
import { AsyncData, asyncData } from './redux/async-data-adt';

interface User {
  id: number;
  name: string;
}

type UserState = AsyncData<User, string>;

const initialState: UserState = asyncData.notAsked<User, string>();
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure, isNotAsked } from './redux/async-data-adt';

if (isSuccess(userState)) {
  console.log(userState.payload);
}

if (isLoading(userState)) {
  console.log('Loading...');
}
```

### Utility Functions

```typescript
import { getAsyncDataValue, getAsyncDataError, isAsyncDataPending } from './redux/async-data-adt';

const user = getAsyncDataValue(userState);
const error = getAsyncDataError(userState);
const isPending = isAsyncDataPending(userState);
```

### Mapping and Transforming

```typescript
import { mapAsyncData, flatMapAsyncData } from './redux/async-data-adt';

// Transform the success value
const userName = mapAsyncData(userState, (user) => user.name);

// Chain async operations
const result = flatMapAsyncData(userState, (user) => asyncData.success(user.id));
```

### Pattern Matching with Fold

```typescript
import { foldAsyncData } from './redux/async-data-adt';

const message = foldAsyncData(userState, {
  notAsked: () => 'Click to load user',
  loading: () => 'Loading user...',
  success: (user) => `User: ${user.name}`,
  failure: (error) => `Error: ${error}`,
});
```

### Redux Integration

```typescript
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

const userReducer = createAsyncDataReducer<User, string>();
const userActions = createAsyncDataActions<User, string>();

// In your store
const state = userReducer(initialState, userActions.request());
const state = userReducer(state, userActions.success({ id: 1, name: 'John' }));
const state = userReducer(state, userActions.failure('Network error'));
const state = userReducer(state, userActions.reset());
```

### Async Middleware

```typescript
import { createAsyncThunk, createAsyncDataMiddleware } from './redux/async-data-middleware';

const fetchUserThunk = createAsyncThunk<User, string>(
  async () => {
    const response = await fetch('/api/user');
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },
  (user) => userActions.success(user),
  (error) => userActions.failure(error)
);

// Add middleware to store
const middleware = createAsyncDataMiddleware();
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Explicit State**: Clear representation of all possible states
3. **No Null/Undefined**: Eliminates null/undefined checks
4. **Composability**: Easy to combine and transform async operations
5. **Testability**: Pure functions make testing straightforward

## Files

- `async-data-adt.ts` - Core ADT definition and utilities
- `async-data-reducer.ts` - Redux reducer and action creators
- `async-data-middleware.ts` - Async middleware for handling thunks
- `example-usage.ts` - Usage examples
- `__tests__/async-data-adt.test.ts` - Comprehensive test suite
