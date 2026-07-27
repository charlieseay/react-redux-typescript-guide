# Async Data ADT (Algebraic Data Type) Pattern

This implementation provides a production-ready pattern for modeling asynchronous data in Redux using TypeScript and Algebraic Data Types.

## Overview

The `AsyncData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The request hasn't been initiated yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

## Core Files

### `async-data-adt.ts`
Defines the `AsyncData` type and utility functions:
- Constructor functions: `notAsked()`, `loading()`, `success()`, `failure()`
- Type guards: `isNotAsked()`, `isLoading()`, `isSuccess()`, `isFailure()`
- Utility functions: `mapAsyncData()`, `flatMapAsyncData()`, `foldAsyncData()`

### `async-data-reducer.ts`
Provides a generic reducer factory for async data:
- `createAsyncDataReducer()`: Creates a reducer for any async data type
- Handles: FETCH_REQUEST, FETCH_SUCCESS, FETCH_FAILURE, RESET actions

### `async-data-thunk.ts`
Provides a thunk factory for async operations:
- `createAsyncDataThunk()`: Creates a thunk that handles async requests
- Automatic error handling and dispatch

### `async-data-selectors.ts`
Provides selector functions for accessing async data:
- `selectAsyncDataValue()`: Get the success data
- `selectAsyncDataError()`: Get the error
- `selectIsAsyncDataLoading()`: Check if loading
- `selectAsyncDataFold()`: Pattern match on all states

### `AsyncDataComponent.tsx`
Provides React components for rendering async data:
- `AsyncDataComponent`: Render based on async state
- `useAsyncData()`: Custom hook for accessing async data

## Usage Examples

### Basic Setup

```typescript
import { AsyncData, createAsyncDataReducer, createAsyncDataThunk } from './redux';

interface User {
  id: number;
  name: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User>();

// Create thunk
const fetchUser = (id: number) =>
  createAsyncDataThunk<User>({
    request: () => fetch(`/api/users/${id}`).then(r => r.json()),
  });
```

### Using in Components

```typescript
const UserComponent = () => {
  const { data, error, isLoading } = useAsyncData(
    (state) => state.user
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (data) return <div>{data.name}</div>;
  return <div>Not loaded</div>;
};
```

### Pattern Matching

```typescript
const result = foldAsyncData(
  asyncData,
  () => 'Not asked',
  () => 'Loading...',
  (data) => `Success: ${data}`,
  (error) => `Error: ${error}`
);
```

## Benefits

1. **Type Safety**: Full TypeScript support with discriminated unions
2. **Exhaustiveness**: Compiler ensures all states are handled
3. **Composability**: Easy to combine and transform async data
4. **Reusability**: Generic factories work with any data type
5. **Error Handling**: Built-in error state management
6. **No Undefined**: Eliminates undefined/null confusion

## Error Handling

The implementation includes comprehensive error handling:
- Automatic error serialization
- Custom error types support
- Error callbacks in thunks
- Error selectors for components

## Testing

The ADT pattern makes testing straightforward:

```typescript
test('should handle success state', () => {
  const data = AsyncData.success({ id: 1, name: 'John' });
  expect(isSuccess(data)).toBe(true);
  expect(getAsyncDataValue(data)).toEqual({ id: 1, name: 'John' });
});
```
