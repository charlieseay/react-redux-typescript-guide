# AsyncData ADT - Modeling Async Data with Algebraic Data Types

This implementation provides a production-ready solution for modeling asynchronous data in Redux applications using Algebraic Data Types (ADT).

## Overview

The `AsyncData` type represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Core Files

### `src/redux/async-data-adt.ts`
Defines the `AsyncData` ADT and provides:
- Constructor functions: `notAsked()`, `loading()`, `success(data)`, `failure(error)`
- Type guards: `isNotAsked()`, `isLoading()`, `isSuccess()`, `isFailure()`
- Utility functions: `fold()`, `map()`, `chain()`, `mapError()`, `getOrElse()`

### `src/redux/async-data-reducer.ts`
Provides Redux reducer utilities:
- `createAsyncDataReducer()`: Factory function to create a reducer
- `createAsyncDataActions()`: Factory function to create action creators

### `src/redux/async-data-saga.ts`
Provides Redux-Saga utilities:
- `createAsyncDataSaga()`: Factory function to create a saga for async operations

### `src/redux/async-data-selectors.ts`
Provides selector functions for accessing async data state

### `src/components/AsyncDataComponent.tsx`
Provides a React component for rendering async data states

## Usage Example

```typescript
import { AsyncData, success, failure, fold } from './redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

// Define your domain types
interface User {
  id: number;
  name: string;
}

// Create actions
const userActions = createAsyncDataActions<User>('FETCH_USER');

// Create reducer
const userReducer = createAsyncDataReducer<User>();

// Use in component
const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (user) => `Hello, ${user.name}!`,
  (error) => `Error: ${error}`
)(asyncData);
```

## Benefits

1. **Type Safety**: Full TypeScript support with discriminated unions
2. **Exhaustiveness Checking**: Compiler ensures all cases are handled
3. **Composability**: Functional utilities for transforming async data
4. **Reusability**: Factory functions for common patterns
5. **Testability**: Pure functions that are easy to test

## Testing

Run tests with:
```bash
npm test tests/async-data-adt.test.ts
```
