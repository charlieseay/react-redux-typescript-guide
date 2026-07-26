# Async Data ADT (Algebraic Data Type)

This module provides a type-safe way to model asynchronous data states in Redux using Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Files

### Core Files

- `async-data-adt.ts` - Core ADT definitions and utility functions
- `async-data-reducer.ts` - Redux reducer factory and action creators
- `async-data-selectors.ts` - Redux selectors for accessing state
- `async-data-middleware.ts` - Middleware for handling async operations
- `async-data-hooks.ts` - React hooks for using AsyncData in components

### Example & Tests

- `async-data-example.ts` - Usage examples
- `__tests__/async-data-adt.test.ts` - Unit tests

## Usage

### Basic Setup

```typescript
import { AsyncData, notAsked, success, failure } from './async-data-adt';
import { createAsyncDataReducer } from './async-data-reducer';

interface User {
  id: number;
  name: string;
}

interface AppState {
  user: AsyncData<User, string>;
}

// Create reducer
const userReducer = createAsyncDataReducer<User, string>(notAsked());
```

### Using with Redux

```typescript
import { useAsyncData, useAsyncDataThunk } from './async-data-hooks';

function UserComponent() {
  const { isLoading, value, error } = useAsyncData(
    (state: AppState) => state.user
  );
  const dispatch = useAsyncDataThunk<User>();

  const fetchUser = () => {
    dispatch(
      () => fetch('/api/user').then(r => r.json()),
      (user) => console.log('Success:', user),
      (error) => console.log('Error:', error)
    );
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (value) return <div>Welcome, {value.name}!</div>;
  return <button onClick={fetchUser}>Load User</button>;
}
```

### Using Fold for Pattern Matching

```typescript
import { fold } from './async-data-adt';

const renderUI = fold(
  () => <div>Not asked</div>,
  () => <div>Loading...</div>,
  (user) => <div>Welcome, {user.name}!</div>,
  (error) => <div>Error: {error}</div>
);

return renderUI(userData);
```

### Using Map and FlatMap

```typescript
import { map, flatMap } from './async-data-adt';

// Transform successful data
const displayName = map((user) => user.name)(userData);

// Chain async operations
const result = flatMap(
  (user) => fetchUserDetails(user.id)
)(userData);
```

## Type Safety

The ADT provides full type safety:

```typescript
const state: AsyncData<User, string> = success(user);

// Type guards narrow the type
if (isSuccess(state)) {
  // state.data is User
  console.log(state.data.name);
}

if (isFailure(state)) {
  // state.error is string
  console.log(state.error);
}
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Utilities like `map`, `flatMap` enable functional composition
4. **Clarity**: State transitions are explicit and traceable
5. **Testing**: Easy to test all state branches

## Error Handling

The ADT supports custom error types:

```typescript
interface ApiError {
  code: number;
  message: string;
}

const state: AsyncData<User, ApiError> = failure({
  code: 404,
  message: 'User not found'
});

const mapped = mapError((err) => err.message)(state);
```
