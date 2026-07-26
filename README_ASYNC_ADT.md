# Async Data ADT (Algebraic Data Type)

This guide demonstrates how to model async data using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The `AsyncData` ADT provides a type-safe way to represent the different states of asynchronous operations:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Core Types

```typescript
type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };
```

## Constructor Functions

```typescript
notAsked<T, E>(): AsyncData<T, E>
loading<T, E>(): AsyncData<T, E>
success<T, E>(data: T): AsyncData<T, E>
failure<T, E>(error: E): AsyncData<T, E>
```

## Utility Functions

### fold
Pattern matching over all states:

```typescript
fold(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R
)(asyncData: AsyncData<T, E>): R
```

### map
Transform the success value:

```typescript
map<T, U, E>(fn: (data: T) => U)(asyncData: AsyncData<T, E>): AsyncData<U, E>
```

### flatMap
Chain async operations:

```typescript
flatMap<T, U, E>(
  fn: (data: T) => AsyncData<U, E>
)(asyncData: AsyncData<T, E>): AsyncData<U, E>
```

### getOrElse
Extract data with a default value:

```typescript
getOrElse<T, E>(defaultValue: T)(asyncData: AsyncData<T, E>): T
```

### State Predicates

```typescript
isNotAsked<T, E>(asyncData: AsyncData<T, E>): boolean
isLoading<T, E>(asyncData: AsyncData<T, E>): boolean
isSuccess<T, E>(asyncData: AsyncData<T, E>): boolean
isFailure<T, E>(asyncData: AsyncData<T, E>): boolean
```

## Usage Examples

### Basic Pattern Matching

```typescript
const message = fold(
  () => 'Not started',
  () => 'Loading...',
  (data) => `Success: ${data}`,
  (error) => `Error: ${error.message}`
)(asyncData);
```

### In React Components

```typescript
<AsyncDataComponent
  asyncData={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### In Redux Reducers

```typescript
const userReducer = createAsyncDataReducer<User, Error>(notAsked());
```

### In Redux Thunks

```typescript
const fetchUser = createAsyncDataThunk<User>(
  'FETCH_USER',
  () => api.getUser()
);
```

## Benefits

1. **Type Safety**: Compile-time guarantees about state shape
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Clarity**: Explicit representation of async states
5. **Testability**: Pure functions make testing straightforward

## Best Practices

1. Always use the constructor functions to create `AsyncData` values
2. Use `fold` for pattern matching instead of manual type checking
3. Leverage `map` and `flatMap` for transformations
4. Create custom error types for domain-specific errors
5. Use selectors to extract data from `AsyncData` in components
