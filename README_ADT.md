# Async Data Modeling with ADT (Algebraic Data Type)

This guide demonstrates how to model async data in Redux using Algebraic Data Types (ADT) for type-safe and exhaustive handling of async states.

## Overview

The ADT approach provides a discriminated union type that represents all possible states of an async operation:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Core Types

```typescript
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };
```

## Benefits

1. **Type Safety**: TypeScript ensures all states are handled
2. **Exhaustiveness**: Pattern matching forces handling of all cases
3. **Composability**: Easy to combine multiple async operations
4. **Clarity**: State transitions are explicit and clear
5. **No Invalid States**: Impossible to have loading + data simultaneously

## Usage Examples

### Basic Setup

```typescript
import { asyncData, AsyncData } from './redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

// Define your data and error types
interface User {
  id: number;
  name: string;
}

interface AppError {
  code: string;
  message: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User, AppError>(
  asyncData.notAsked<User, AppError>()
);

// Create actions
const userActions = createAsyncDataActions<User, AppError>();
```

### Pattern Matching with fold

```typescript
import { fold } from './redux/async-data-adt';

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (user) => `Hello, ${user.name}!`,
  (error) => `Error: ${error.message}`
)(userAsyncData);
```

### Using in React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  asyncData={userAsyncData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### Async Thunks

```typescript
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUser = createAsyncThunk<User, AppError>(
  () => fetch('/api/user').then(r => r.json()),
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error'
  })
);

// Dispatch in component
dispatch(fetchUser());
```

## File Structure

- `src/redux/async-data-adt.ts` - Core ADT types and utilities
- `src/redux/async-data-reducer.ts` - Reducer and action creators
- `src/redux/async-data-thunk.ts` - Async thunk helpers
- `src/redux/async-data-selectors.ts` - Selector utilities
- `src/components/AsyncDataComponent.tsx` - Reusable React component
- `src/examples/` - Complete working examples

## API Reference

### Factory Functions

- `asyncData.notAsked<T, E>()` - Create NotAsked state
- `asyncData.loading<T, E>()` - Create Loading state
- `asyncData.success<T, E>(data)` - Create Success state
- `asyncData.failure<T, E>(error)` - Create Failure state

### Utilities

- `fold(onNotAsked, onLoading, onSuccess, onFailure)(asyncData)` - Pattern match
- `map(f)(asyncData)` - Transform success value
- `flatMap(f)(asyncData)` - Chain async operations
- `getOrElse(defaultValue)(asyncData)` - Extract value or default
- `isNotAsked(asyncData)` - Check state
- `isLoading(asyncData)` - Check state
- `isSuccess(asyncData)` - Check state
- `isFailure(asyncData)` - Check state

## Best Practices

1. Always define specific error types instead of using generic Error
2. Use `fold` for exhaustive pattern matching
3. Leverage TypeScript's type inference
4. Create domain-specific action creators
5. Handle all four states in UI components
6. Use selectors to access state properties
