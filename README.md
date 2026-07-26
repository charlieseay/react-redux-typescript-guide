# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Usage

### Basic Setup

```typescript
import { AsyncData, success, failure, loading, notAsked } from './redux/async-data-adt';

// Create states
const state1 = notAsked<User>();
const state2 = loading<User>();
const state3 = success<User>({ id: 1, name: 'John' });
const state4 = failure<User>('Network error');
```

### Type Guards

```typescript
import { isSuccess, isFailure, isLoading, isNotAsked } from './redux/async-data-adt';

if (isSuccess(data)) {
  console.log(data.data); // TypeScript knows data is available
}
```

### Transformations

```typescript
import { map, flatMap, fold } from './redux/async-data-adt';

// Map over success value
const doubled = map((x) => x * 2, success(5));

// Chain operations
const result = flatMap(
  (user) => success(user.name),
  success({ id: 1, name: 'John' })
);

// Pattern matching
const message = fold(
  () => 'Not started',
  () => 'Loading...',
  (user) => `Hello ${user.name}`,
  (error) => `Error: ${error}`,
  asyncData
);
```

### React Component

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent<User>
  data={asyncData}
  onSuccess={(user) => <div>{user.name}</div>}
  onFailure={(error) => <div>Error: {error}</div>}
/>
```

### Redux Integration

```typescript
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUserThunk = createAsyncThunk(
  () => fetch('/api/user').then(r => r.json()),
  (error) => error instanceof Error ? error.message : 'Unknown error'
);

dispatch(fetchUserThunk);
```

## Benefits

- **Type Safety**: Impossible states are unrepresentable
- **Exhaustiveness Checking**: TypeScript ensures all cases are handled
- **Composability**: Easy to combine and transform async operations
- **Testability**: Pure functions make testing straightforward
- **Clarity**: Explicit state representation eliminates ambiguity

## Files

- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer for async data
- `src/redux/async-data-thunk.ts` - Thunk creators for async operations
- `src/components/AsyncDataComponent.tsx` - React component for rendering async data
- `src/redux/store.ts` - Redux store configuration
- `src/examples/UserExample.tsx` - Example usage
- `src/tests/async-data-adt.test.ts` - Unit tests
