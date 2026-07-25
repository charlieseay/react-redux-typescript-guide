# Async Data Modeling with ADT

This module provides a production-ready implementation for modeling asynchronous data using Algebraic Data Types (ADT) in Redux with TypeScript.

## Overview

The `RemoteData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation completed successfully with data

## Features

- **Type-safe**: Full TypeScript support with proper type inference
- **Composable**: Functional operations like `map`, `flatMap`, and `fold`
- **Redux Integration**: Middleware and reducer utilities for Redux
- **React Components**: Ready-to-use components for rendering async states
- **Pattern Matching**: `fold` function for exhaustive pattern matching

## Usage

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const userData = success({ id: 1, name: 'John' });

const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error}`,
  (user) => `Welcome, ${user.name}!`
)(userData);
```

### With Redux

```typescript
import { createAsyncDataReducer, asyncDataSuccess } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-middleware';

const userReducer = createAsyncDataReducer<ApiError, User>();

dispatch(
  createAsyncDataThunk<ApiError, User>(
    () => fetchUser(userId),
    handleApiError
  )
);
```

### With React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <ErrorMessage error={error} />}
  onSuccess={(user) => <UserCard user={user} />}
/>
```

## File Structure

- `src/redux/async-data-adt.ts` - Core ADT implementation
- `src/redux/async-data-reducer.ts` - Redux reducer utilities
- `src/redux/async-data-middleware.ts` - Redux middleware for async operations
- `src/redux/async-data-selectors.ts` - Redux selectors
- `src/components/AsyncDataComponent.tsx` - React component for rendering async states
- `src/examples/` - Example implementations
- `tests/` - Test suite

## API Reference

### Constructors

- `notAsked<E, A>(): RemoteData<E, A>`
- `loading<E, A>(): RemoteData<E, A>`
- `success<E, A>(data: A): RemoteData<E, A>`
- `failure<E, A>(error: E): RemoteData<E, A>`

### Type Guards

- `isNotAsked<E, A>(rd: RemoteData<E, A>): boolean`
- `isLoading<E, A>(rd: RemoteData<E, A>): boolean`
- `isSuccess<E, A>(rd: RemoteData<E, A>): boolean`
- `isFailure<E, A>(rd: RemoteData<E, A>): boolean`

### Operations

- `fold<E, A, B>(onNotAsked, onLoading, onFailure, onSuccess)(rd): B`
- `map<E, A, B>(f: (a: A) => B)(rd): RemoteData<E, B>`
- `mapError<E, F, A>(f: (e: E) => F)(rd): RemoteData<F, A>`
- `flatMap<E, A, B>(f: (a: A) => RemoteData<E, B>)(rd): RemoteData<E, B>`
- `getOrElse<E, A>(defaultValue: A)(rd): A`

## Error Handling

The implementation includes comprehensive error handling:

- Type-safe error representation through the generic `E` type parameter
- Error transformation via `mapError`
- Custom error handlers in middleware
- Exhaustive pattern matching with `fold`

## Testing

Run tests with:

```bash
npm test
```

The test suite covers:

- Constructor functions
- Type guards
- Fold operations
- Map and flatMap transformations
- GetOrElse default values
