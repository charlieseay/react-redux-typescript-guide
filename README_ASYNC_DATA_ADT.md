# Async Data ADT (Algebraic Data Type)

This guide demonstrates how to model async data using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The Async Data ADT provides a type-safe way to represent the different states of asynchronous operations:

- **NotAsked**: The async operation hasn't been initiated yet
- **Loading**: The async operation is in progress
- **Success**: The async operation completed successfully with a value
- **Failure**: The async operation failed with an error

## Core Types

```typescript
type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; value: T }
  | { type: 'Failure'; error: E };
```

## Type Guards

Type guards help safely narrow down the AsyncData type:

```typescript
isNotAsked(data) // boolean
isLoading(data)  // boolean
isSuccess(data)  // boolean
isFailure(data)  // boolean
```

## Constructors

Create AsyncData instances:

```typescript
notAsked<T, E>()      // AsyncData<T, E>
loading<T, E>()       // AsyncData<T, E>
success<T, E>(value)  // AsyncData<T, E>
failure<T, E>(error)  // AsyncData<T, E>
```

## Utility Functions

### fold

Handle all cases of AsyncData:

```typescript
fold(
  () => 'Not asked',
  () => 'Loading',
  (value) => `Success: ${value}`,
  (error) => `Error: ${error}`,
  data
)
```

### map

Transform the success value:

```typescript
map((value) => value * 2, data)
```

### flatMap

Chain async operations:

```typescript
flatMap((value) => success(value + 1), data)
```

### getOrElse

Get the value or a default:

```typescript
getOrElse(defaultValue, data)
```

## Redux Integration

### Reducer

```typescript
const userReducer = createAsyncDataReducer<User, Error>();
```

### Thunk

```typescript
const fetchUserThunk = createAsyncThunk(
  () => fetchUser(id),
  {
    onSuccess: (user) => console.log(user),
    onFailure: (error) => console.error(error),
  }
);
```

### Selectors

```typescript
selectAsyncData(state)  // AsyncData<T, E>
selectIsLoading(state)  // boolean
selectData(state)       // T | null
selectError(state)      // E | null
```

## React Integration

### Component

```typescript
<AsyncDataComponent
  data={data}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### Hook

```typescript
const { data, isLoading, value, error, refetch } = useAsyncData(
  () => fetchUser(id),
  (state) => state.user
);
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Clarity**: Explicit state representation
4. **Composability**: Easy to combine and transform async operations
5. **Error Handling**: Typed error handling throughout

## Example

See `examples/user-data-example.ts` for a complete working example.
