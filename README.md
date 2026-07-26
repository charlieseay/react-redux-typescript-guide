# Async Data ADT (Algebraic Data Type)

This module provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of asynchronous operations:

- **NotAsked**: The request hasn't been initiated yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with a value
- **Failure**: The request failed with an error

## Usage

### Basic Setup

```typescript
import { AsyncData } from './redux/async-data-adt';

// Define your data type
interface User {
  id: number;
  name: string;
}

// Create async data state
const userState: AsyncData<User> = AsyncData.notAsked();
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure } from './redux/async-data-adt';

if (isSuccess(userState)) {
  console.log(userState.payload); // TypeScript knows this is User
}
```

### Utility Functions

```typescript
import { getAsyncDataValue, mapAsyncData, foldAsyncData } from './redux/async-data-adt';

// Extract value safely
const user = getAsyncDataValue(userState); // User | null

// Transform success values
const mapped = mapAsyncData(userState, (user) => user.name);

// Pattern match over all states
const result = foldAsyncData(
  userState,
  () => 'Not asked',
  () => 'Loading...',
  (user) => `Hello, ${user.name}`,
  (error) => `Error: ${error}`
);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

// Create reducer
const userReducer = createAsyncDataReducer<User>();

// Create thunk
const fetchUser = (id: number) =>
  createAsyncDataThunk<User>('FETCH_USER', {
    request: () => fetch(`/api/users/${id}`).then(r => r.json()),
  });
```

### In React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent<User>
  data={userState}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <Error message={error} />}
/>
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Predictability**: Clear state transitions
5. **Testability**: Pure functions with no side effects

## API Reference

### Constructors

- `AsyncData.notAsked<T, E>(): AsyncData<T, E>`
- `AsyncData.loading<T, E>(): AsyncData<T, E>`
- `AsyncData.success<T, E>(payload: T): AsyncData<T, E>`
- `AsyncData.failure<T, E>(error: E): AsyncData<T, E>`

### Type Guards

- `isNotAsked<T, E>(data: AsyncData<T, E>): boolean`
- `isLoading<T, E>(data: AsyncData<T, E>): boolean`
- `isSuccess<T, E>(data: AsyncData<T, E>): boolean`
- `isFailure<T, E>(data: AsyncData<T, E>): boolean`

### Utilities

- `getAsyncDataValue<T, E>(data: AsyncData<T, E>): T | null`
- `getAsyncDataError<T, E>(data: AsyncData<T, E>): E | null`
- `isAsyncDataPending<T, E>(data: AsyncData<T, E>): boolean`
- `mapAsyncData<T, U, E>(data: AsyncData<T, E>, fn: (value: T) => U): AsyncData<U, E>`
- `flatMapAsyncData<T, U, E>(data: AsyncData<T, E>, fn: (value: T) => AsyncData<U, E>): AsyncData<U, E>`
- `foldAsyncData<T, E, R>(data: AsyncData<T, E>, onNotAsked, onLoading, onSuccess, onFailure): R`
