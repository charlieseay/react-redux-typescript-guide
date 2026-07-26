# Async Data Modeling with ADT

This implementation provides a production-ready solution for modeling asynchronous data using Algebraic Data Types (ADT) in Redux with TypeScript.

## Overview

The `RemoteData` ADT represents four possible states of async operations:
- **NotAsked**: Initial state, data hasn't been requested
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Files

### Core ADT (`src/redux/async-data-adt.ts`)
Defines the `RemoteData` type and utility functions:
- Constructor functions: `notAsked()`, `loading()`, `failure()`, `success()`
- Type guards: `isNotAsked()`, `isLoading()`, `isFailure()`, `isSuccess()`
- Functional operations: `fold()`, `map()`, `mapError()`, `chain()`, `getOrElse()`

### Reducer (`src/redux/async-data-reducer.ts`)
Provides Redux integration:
- `createAsyncDataReducer()`: Factory function to create type-safe reducers
- Action creators: `asyncDataRequest()`, `asyncDataSuccess()`, `asyncDataFailure()`, `asyncDataReset()`

### Selectors (`src/redux/async-data-selectors.ts`)
Provides selector factory:
- `createAsyncDataSelectors()`: Creates type-safe selectors for state queries

### Middleware (`src/redux/async-data-middleware.ts`)
Handles async operations:
- `createAsyncDataMiddleware()`: Middleware for async thunk actions
- `createAsyncDataThunk()`: Helper to create async thunk actions

### Component (`src/components/AsyncDataComponent.tsx`)
React component for rendering async data:
- `AsyncDataComponent`: Renders based on RemoteData state

## Usage Example

```typescript
import { RemoteData, fold, success, failure } from './redux/async-data-adt';

const userData: RemoteData<Error, User> = success({ id: 1, name: 'John' });

const display = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `User: ${user.name}`
)(userData);
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching prevents missing cases
2. **Composability**: Functional operations like `map()` and `chain()`
3. **Clarity**: Explicit state representation eliminates ambiguity
4. **Testability**: Pure functions are easy to test
5. **Error Handling**: Errors are first-class citizens

## Testing

All functions are pure and easily testable:

```typescript
const result = map((x) => x * 2)(success(5));
assert(isSuccess(result) && result.data === 10);
```
