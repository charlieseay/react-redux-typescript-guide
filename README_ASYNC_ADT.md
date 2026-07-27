# Async Data Modeling with ADT (Algebraic Data Type)

This guide demonstrates how to model asynchronous data using Algebraic Data Types (ADT) in a React-Redux-TypeScript application.

## Overview

The `RemoteData` ADT provides a type-safe way to represent the four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Core Types

```typescript
type RemoteData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: A };
```

## Constructor Functions

```typescript
notAsked<E, A>(): RemoteData<E, A>
loading<E, A>(): RemoteData<E, A>
failure<E, A>(error: E): RemoteData<E, A>
success<E, A>(data: A): RemoteData<E, A>
```

## Type Guards

Use type guards to safely check the state:

```typescript
isNotAsked(rd: RemoteData<E, A>): boolean
isLoading(rd: RemoteData<E, A>): boolean
isFailure(rd: RemoteData<E, A>): boolean
isSuccess(rd: RemoteData<E, A>): boolean
```

## Pattern Matching with Fold

The `fold` function provides exhaustive pattern matching:

```typescript
fold(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B
)(remoteData: RemoteData<E, A>): B
```

## Functor Operations

### Map

Transform the success value:

```typescript
map((x: A) => B)(remoteData: RemoteData<E, A>): RemoteData<E, B>
```

### Chain (FlatMap)

Compose dependent async operations:

```typescript
chain((x: A) => RemoteData<E, B>)(remoteData: RemoteData<E, A>): RemoteData<E, B>
```

## Utility Functions

### getOrElse

Extract value with a default:

```typescript
getOrElse(defaultValue: A)(remoteData: RemoteData<E, A>): A
```

### getErrorOrElse

Extract error with a default:

```typescript
getErrorOrElse(defaultError: E)(remoteData: RemoteData<E, A>): E | null
```

## Usage Examples

### Basic Type Guard Pattern

```typescript
const remoteData: RemoteData<AppError, User[]> = /* ... */;

if (isSuccess(remoteData)) {
  console.log(remoteData.data);
}

if (isFailure(remoteData)) {
  console.log(remoteData.error);
}
```

### Fold Pattern

```typescript
const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (users) => `Loaded ${users.length} users`
)(remoteData);
```

### Composition

```typescript
const result = chain(
  (users) => users.length > 0 ? success(users) : failure('No users')
)(map((users) => users.filter(u => u.active))(remoteData));
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easily combine multiple async operations
4. **Clarity**: Explicit state representation
5. **Testability**: Pure functions are easy to test

## Integration with Redux

The `createAsyncDataReducer` factory creates a reducer for managing async data:

```typescript
const usersReducer = createAsyncDataReducer<AppError, User[]>(notAsked());
```

Actions:
- `FETCH_START`: Transitions to Loading state
- `FETCH_SUCCESS`: Transitions to Success state with data
- `FETCH_FAILURE`: Transitions to Failure state with error
- `RESET`: Transitions back to NotAsked state

## Integration with Thunks

The `createAsyncThunk` factory creates a thunk for async operations:

```typescript
const fetchUsersThunk = createAsyncThunk(
  () => fetch('/api/users').then(r => r.json()),
  (error) => ({ code: 'FETCH_ERROR', message: error.message })
);
```
