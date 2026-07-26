# Async Data ADT (Algebraic Data Type) Pattern

This module provides a production-ready implementation for modeling async data states using Algebraic Data Types in Redux with TypeScript.

## Overview

The AsyncData ADT represents all possible states of an asynchronous operation:

- **Initial**: The operation hasn't started yet
- **Pending**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Usage

### Basic Setup

```typescript
import {
  createAsyncDataReducer,
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
  selectData,
  selectIsLoading,
  selectHasError,
} from './redux/async-data';

interface User {
  id: number;
  name: string;
  email: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User>();
```

### In Redux Store

```typescript
import { createStore, combineReducers } from 'redux';
import { createAsyncDataReducer } from './redux/async-data';

const rootReducer = combineReducers({
  user: createAsyncDataReducer(),
  posts: createAsyncDataReducer(),
});

const store = createStore(rootReducer);
```

### Dispatching Actions

```typescript
// Request
store.dispatch(asyncDataRequest('user-request'));

// Success
store.dispatch(asyncDataSuccess('user-request', {
  id: 1,
  name: 'John',
  email: 'john@example.com',
}));

// Failure
store.dispatch(asyncDataFailure('user-request', 'Failed to fetch user'));

// Reset
store.dispatch(asyncDataReset('user-request'));
```

### Using Selectors

```typescript
const state = store.getState();

// Check state type
if (selectIsSuccess(state.user)) {
  const userData = selectData(state.user);
  console.log(userData);
}

// Check if loading
if (selectIsLoading(state.user)) {
  console.log('Loading...');
}

// Check for errors
if (selectHasError(state.user)) {
  const error = selectError(state.user);
  console.log('Error:', error);
}
```

### Using Type Guards

```typescript
import { isSuccess, isFailure, isPending } from './redux/async-data';

const handleAsyncData = (data: AsyncData<User>) => {
  if (isSuccess(data)) {
    console.log('User:', data.payload);
  } else if (isFailure(data)) {
    console.log('Error:', data.error);
  } else if (isPending(data)) {
    console.log('Loading...');
  }
};
```

### Multiple Async Requests

```typescript
import { createMultiAsyncDataReducer } from './redux/async-data';

const multiUserReducer = createMultiAsyncDataReducer<User>();

// State structure: { [requestId]: AsyncData<User> }
const state = {
  'user-1': { type: 'SUCCESS', payload: { id: 1, name: 'John', email: 'john@example.com' } },
  'user-2': { type: 'PENDING' },
  'user-3': { type: 'FAILURE', error: 'Not found' },
};
```

### With Middleware

```typescript
import { createStore, applyMiddleware } from 'redux';
import { asyncDataMiddleware, createAsyncThunk } from './redux/async-data';

const store = createStore(rootReducer, applyMiddleware(asyncDataMiddleware));

// Dispatch async thunk
const fetchUser = (userId: number) => {
  return createAsyncThunk(
    `user-${userId}`,
    fetch(`/api/users/${userId}`).then(res => res.json())
  );
};

store.dispatch(fetchUser(1));
```

## API Reference

### Types

- `AsyncData<T>`: Union type of all possible states
- `Initial`: Initial state
- `Pending`: Loading state
- `Success<T>`: Success state with data
- `Failure`: Failure state with error

### Type Guards

- `isInitial(data)`: Check if state is Initial
- `isPending(data)`: Check if state is Pending
- `isSuccess(data)`: Check if state is Success
- `isFailure(data)`: Check if state is Failure

### State Creators

- `createInitial()`: Create Initial state
- `createPending()`: Create Pending state
- `createSuccess(payload)`: Create Success state
- `createFailure(error)`: Create Failure state

### Selectors

- `selectIsInitial(data)`: Check if Initial
- `selectIsPending(data)`: Check if Pending
- `selectIsSuccess(data)`: Check if Success
- `selectIsFailure(data)`: Check if Failure
- `selectData(data)`: Get payload (or null)
- `selectError(data)`: Get error (or null)
- `selectIsLoading(data)`: Check if loading
- `selectHasData(data)`: Check if has data
- `selectHasError(data)`: Check if has error

### Reducers

- `createAsyncDataReducer<T>()`: Create single request reducer
- `createMultiAsyncDataReducer<T>()`: Create multi-request reducer

### Middleware

- `asyncDataMiddleware`: Middleware for handling async thunks
- `createAsyncThunk(requestId, promise)`: Create async thunk action

## Benefits

1. **Type Safety**: Full TypeScript support with discriminated unions
2. **Exhaustiveness Checking**: Compiler ensures all states are handled
3. **No Undefined States**: Impossible to represent invalid states
4. **Reusable**: Generic implementation works with any data type
5. **Testable**: Pure functions and clear state transitions
6. **Production Ready**: Error handling and edge cases covered

## Testing

Run tests with:

```bash
npm test -- src/redux/async-data/__tests__
```

All tests are included in the `__tests__` directory.
