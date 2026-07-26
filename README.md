# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data states in Redux using Algebraic Data Types.

## Overview

The `AsyncData` type represents four possible states of asynchronous operations:

- **NotAsked**: Data hasn't been requested yet
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Usage

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const data = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (payload) => `Success: ${payload.name}`,
  (error) => `Error: ${error}`,
  data
);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

const usersReducer = createAsyncDataReducer<User[]>();

const fetchUsers = createAsyncDataThunk(
  () => fetch('/api/users').then(r => r.json()),
  (error) => error instanceof Error ? error.message : 'Unknown error'
);
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure } from './redux/async-data-adt';

if (isSuccess(data)) {
  console.log(data.payload);
} else if (isLoading(data)) {
  console.log('Loading...');
} else if (isFailure(data)) {
  console.log('Error:', data.error);
}
```

### Mapping Operations

```typescript
import { map, flatMap, bimap } from './redux/async-data-adt';

// Transform the success value
const mapped = map((users) => users.length, data);

// Chain async operations
const chained = flatMap(
  (users) => success(users.filter(u => u.active)),
  data
);

// Transform both success and failure
const bimapped = bimap(
  (users) => users.map(u => u.name),
  (error) => `Error: ${error}`,
  data
);
```

## Files

- `src/redux/async-data-adt.ts` - Core ADT implementation
- `src/redux/async-data-reducer.ts` - Redux reducer factory
- `src/redux/async-data-thunk.ts` - Redux thunk factory
- `src/hooks/useAsyncData.ts` - Custom hook for async data
- `src/selectors/asyncDataSelectors.ts` - Selector functions
- `tests/async-data-adt.test.ts` - Unit tests

## Benefits

- **Type Safety**: Exhaustive pattern matching with TypeScript
- **Composability**: Functor, Applicative, and Monad operations
- **Clarity**: Explicit state representation
- **Testability**: Pure functions and predictable state transitions
