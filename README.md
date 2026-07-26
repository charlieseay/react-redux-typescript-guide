# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data in Redux using TypeScript.

## Overview

The `AsyncData` ADT represents four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Usage

### Basic Setup

```typescript
import { AsyncData, asyncData } from './redux/async-data-adt';

// Create initial state
const initialState: AsyncData<User> = asyncData.notAsked();
```

### Using with Redux

```typescript
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

const userReducer = createAsyncDataReducer<User, ApiError>(asyncData.notAsked());
const userActions = createAsyncDataActions<User, ApiError>();
```

### Dispatching Async Operations

```typescript
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUser = (userId: number) =>
  createAsyncThunk<User, ApiError>(
    () => fetch(`/api/users/${userId}`).then(r => r.json()),
    (user) => console.log('Success:', user),
    (error) => console.error('Error:', error)
  );

// In component
dispatch(fetchUser(123));
```

### Pattern Matching with Fold

```typescript
import { fold } from './redux/async-data-adt';

const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (user) => `Hello, ${user.name}!`,
  (error) => `Error: ${error.message}`
)(userData);
```

### Type Guards

```typescript
import { isSuccess, isFailure, isLoading } from './redux/async-data-adt';

if (isSuccess(userData)) {
  console.log(userData.data);
} else if (isFailure(userData)) {
  console.error(userData.error);
}
```

### Transformations

```typescript
import { map, flatMap, mapError } from './redux/async-data-adt';

// Transform data
const transformed = map((user) => user.name)(userData);

// Chain operations
const chained = flatMap((user) => fetchUserPosts(user.id))(userData);

// Transform errors
const withCustomError = mapError((e) => new CustomError(e.message))(userData);
```

### React Components

```typescript
import { AsyncDataComponent, useAsyncData } from './components/AsyncDataComponent';

// Using component
<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>

// Using hook
const { isLoading, isSuccess, data, error } = useAsyncData(userData);
```

## Benefits

1. **Type Safety**: Compile-time guarantees about async state
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Clarity**: Explicit representation of all possible states
5. **Testability**: Pure functions that are easy to test

## Files

- `src/redux/async-data-adt.ts` - Core ADT definition and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer and action creators
- `src/redux/async-data-thunk.ts` - Async thunk middleware
- `src/components/AsyncDataComponent.tsx` - React component and hooks
- `src/examples/user-example.ts` - Complete usage example
- `src/examples/async-data-example.test.ts` - Test examples
