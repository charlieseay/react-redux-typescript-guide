# Async Data ADT (Algebraic Data Type) Pattern

This implementation provides a production-ready pattern for modeling asynchronous data in Redux using Algebraic Data Types.

## Overview

The AsyncData ADT represents four possible states of async operations:
- `NotAsked`: Initial state, no request made
- `Loading`: Request in progress
- `Success`: Request completed with data
- `Failure`: Request failed with error

## Core Files

### `async-data-adt.ts`
Defines the AsyncData type and utility functions:
- Type constructors: `asyncData.notAsked()`, `asyncData.loading()`, etc.
- Type guards: `isLoading()`, `isSuccess()`, etc.
- Functional utilities: `fold()`, `map()`, `chain()`, `getOrElse()`

### `async-data-reducer.ts`
Provides Redux reducer factory and action creators:
- `createAsyncDataReducer()`: Generic reducer factory
- Action creators: `asyncDataRequest()`, `asyncDataSuccess()`, etc.

### `async-data-thunk.ts`
Thunk middleware integration:
- `createAsyncThunk()`: Factory for creating async thunks with error handling

### `async-data-selectors.ts`
Selector factory for accessing async data state:
- `createAsyncDataSelectors()`: Creates typed selectors

### `AsyncDataComponent.tsx`
React component for rendering async states:
- `AsyncDataComponent`: Render prop pattern component
- `useAsyncData`: Hook for accessing async data state

## Usage Example

```typescript
// Define your domain types
interface User {
  id: number;
  name: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User, ApiError>();

// Create thunk
const fetchUser = (id: number) =>
  createAsyncThunk<User, ApiError>(
    () => fetch(`/api/users/${id}`).then(r => r.json()),
    (error) => ({
      code: 'FETCH_ERROR',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  );

// Use in component
const UserComponent = ({ userId }) => {
  const dispatch = useDispatch();
  const userAsyncData = useSelector(state => state.user);

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [userId]);

  return (
    <AsyncDataComponent
      asyncData={userAsyncData}
      onLoading={() => <Spinner />}
      onSuccess={(user) => <UserCard user={user} />}
      onFailure={(error) => <ErrorMessage error={error} />}
    />
  );
};
```

## Benefits

1. **Type Safety**: Full TypeScript support with discriminated unions
2. **Exhaustiveness**: Compiler ensures all states are handled
3. **Reusability**: Generic factories work with any data type
4. **Functional**: Composable utilities (map, chain, fold)
5. **Testability**: Pure functions, easy to test
6. **Error Handling**: Explicit error type support

## Error Handling

The pattern supports custom error types:

```typescript
// Simple string errors
type AsyncData<T> = AsyncData<T, string>;

// Complex error objects
interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}
type AsyncData<T> = AsyncData<T, ApiError>;
```
