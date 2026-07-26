# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready solution for modeling async data in Redux using TypeScript Algebraic Data Types.

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: The request has not been initiated
- **Loading**: The request is in progress
- **Failure**: The request failed with an error
- **Success**: The request succeeded with data

## Files

### `src/redux/async-data-adt.ts`
Core ADT definitions and utility functions:
- `RemoteData<E, A>`: The main type
- Constructor functions: `notAsked()`, `loading()`, `failure()`, `success()`
- Pattern matching: `fold()` for exhaustive handling
- Transformations: `map()`, `flatMap()`
- Type guards: `isNotAsked()`, `isLoading()`, `isFailure()`, `isSuccess()`
- Utilities: `getOrElse()`

### `src/redux/async-data-reducer.ts`
Redux reducer and action creators:
- Generic `createAsyncReducer()` factory
- Action types: `FetchRequestAction`, `FetchSuccessAction`, `FetchFailureAction`
- Action creators: `fetchRequest()`, `fetchSuccess()`, `fetchFailure()`

### `src/redux/async-data-thunk.ts`
Redux Thunk integration:
- `AppThunk` type definition
- `createAsyncThunk()` factory for async operations
- Example: `fetchUserData()` thunk

### `src/redux/store.ts`
Redux store configuration with example state shape

### `src/components/UserProfile.tsx`
Example React component using the ADT pattern

### `src/components/UserProfile.test.tsx`
Comprehensive test suite covering all states

## Usage Example

```typescript
import { fold } from './redux/async-data-adt';
import { useSelector } from 'react-redux';

const MyComponent = () => {
  const data = useSelector(state => state.user);

  return fold(
    () => <div>Not asked</div>,
    () => <div>Loading...</div>,
    (error) => <div>Error: {error.message}</div>,
    (user) => <div>{user.name}</div>
  )(data);
};
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching prevents missing cases
2. **Composability**: `map()` and `flatMap()` enable functional composition
3. **Clarity**: Explicit state representation eliminates ambiguity
4. **Testability**: Pure functions are easy to test
5. **Maintainability**: Clear separation of concerns

## Error Handling

The implementation includes:
- Proper error propagation through the ADT
- Type-safe error handling in components
- Retry mechanisms in UI
- Exhaustive pattern matching to prevent missed states
