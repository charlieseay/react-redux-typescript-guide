# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready pattern for modeling asynchronous data in Redux using TypeScript Algebraic Data Types.

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: Data hasn't been requested yet
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Usage

### Basic Setup

```typescript
import { RemoteData, success, failure, loading, notAsked } from './redux/async-data-adt';

type UserData = RemoteData<AppError, User>;
```

### Pattern Matching

```typescript
const message = fold<AppError, User, string>(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `Hello, ${user.name}`
)(userData);
```

### Using with Redux

```typescript
const userReducer = createAsyncDataReducer<AppError, User>();
const userActions = createAsyncDataActions<AppError, User>();
```

### Using with Thunks

```typescript
const fetchUserThunk = createAsyncDataThunk<AppError, User>(
  () => userService.getUser(1),
  userActions
);

dispatch(fetchUserThunk);
```

### Using with Hooks

```typescript
const { data, fetch } = useAsyncData(
  (state) => state.user.data,
  fetchUserThunk
);
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Clarity**: Explicit state representation eliminates ambiguous states
3. **Composability**: Functional operations (map, flatMap) for transformations
4. **Maintainability**: Clear separation of concerns and predictable behavior
5. **Error Handling**: Proper error propagation and handling

## Files

- `async-data-adt.ts`: Core ADT definitions and utilities
- `async-data-reducer.ts`: Redux reducer factory and action creators
- `async-data-thunk.ts`: Thunk middleware integration
- `useAsyncData.ts`: Custom hook for easy integration
- `userService.ts`: Example API service
- `errors.ts`: Error type definitions
- `AsyncDataExample.tsx`: React component example
