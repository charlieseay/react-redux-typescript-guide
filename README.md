# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Core Files

### `async-data-adt.ts`
Defines the `RemoteData` type and utility functions:
- Constructor functions: `notAsked()`, `loading()`, `failure()`, `success()`
- Pattern matching: `fold()` function
- Type guards: `isNotAsked()`, `isLoading()`, `isFailure()`, `isSuccess()`
- Transformations: `map()`, `flatMap()`, `mapError()`, `getOrElse()`

### `async-data-reducer.ts`
Provides a generic reducer factory for managing async data state:
- `createAsyncDataReducer<E, A>()`: Creates a reducer for your specific error and data types
- Actions: `FETCH_REQUEST`, `FETCH_SUCCESS`, `FETCH_FAILURE`, `RESET`

### `async-data-selectors.ts`
Selector functions for accessing async data state:
- `selectAsyncData()`: Get the full RemoteData
- `selectIsLoading()`, `selectIsSuccess()`, `selectIsFailure()`, `selectIsNotAsked()`
- `selectData()`: Get data or null
- `selectError()`: Get error or null

### `async-data-thunks.ts`
Thunk factory for async operations:
- `createAsyncDataThunk<E, A>()`: Creates a thunk that handles async operations

### `AsyncDataComponent.tsx`
React component for rendering async data:
- Accepts handlers for each state
- Provides default UI for loading and error states

## Usage Example

```typescript
import { RemoteData, success, fold } from './redux/async-data-adt';

// Define your types
interface User {
  id: number;
  name: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create RemoteData instances
const userData: RemoteData<ApiError, User> = success({
  id: 1,
  name: 'John Doe',
});

// Pattern match on the data
const message = fold(
  () => 'Not loaded',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `Hello, ${user.name}!`
)(userData);
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Composability**: Chain operations with `map()` and `flatMap()`
3. **Testability**: Pure functions are easy to test
4. **Maintainability**: Clear separation of concerns
5. **Reusability**: Generic utilities work with any error and data types

## Error Handling

The implementation includes:
- Proper error propagation through the ADT
- Error transformation with `mapError()`
- Default error handling in thunks
- Type-safe error access through selectors
