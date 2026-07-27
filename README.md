# Async Data ADT (Algebraic Data Type)

This is a production-ready implementation of modeling async data using Algebraic Data Types (ADT) in TypeScript for React-Redux applications.

## Overview

The AsyncData ADT provides a type-safe way to model asynchronous operations with four distinct states:

- **NotAsked**: Initial state, operation hasn't been initiated
- **Loading**: Operation is in progress
- **Success**: Operation completed successfully with a value
- **Failure**: Operation failed with an error

## Features

✅ **Type-Safe**: Full TypeScript support with exhaustive pattern matching
✅ **Composable**: Includes map, chain, and fold operations
✅ **Redux Integration**: Reducers, actions, and selectors included
✅ **React Components**: Ready-to-use components and hooks
✅ **Middleware Support**: Async thunk handling middleware
✅ **Well-Tested**: Comprehensive test suite included

## Installation

Copy the files from `src/redux/` to your project.

## Usage

### Basic Usage

```typescript
import { asyncData, isSuccess, foldAsyncData } from './redux/async-data-adt';

// Create states
const notAsked = asyncData.notAsked();
const loading = asyncData.loading();
const success = asyncData.success({ id: 1, name: 'John' });
const failure = asyncData.failure('Network error');

// Pattern matching
const message = foldAsyncData(
  () => 'Not asked',
  () => 'Loading...',
  (data) => `Success: ${data.name}`,
  (error) => `Error: ${error}`
)(success);
```

### With Redux

```typescript
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';
import { createAsyncDataSelectors } from './redux/async-data-selectors';

interface User {
  id: number;
  name: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User>(asyncData.notAsked());

// Create actions
const userActions = createAsyncDataActions<User>();

// Create selectors
const userSelectors = createAsyncDataSelectors<User>();

// Use in Redux store
const store = createStore({
  user: userReducer,
});
```

### With React Components

```typescript
import { AsyncDataComponent, useAsyncData } from './components/AsyncDataComponent';

function MyComponent({ userData }) {
  return (
    <AsyncDataComponent
      data={userData}
      onLoading={() => <div>Loading...</div>}
      onSuccess={(user) => <div>Welcome, {user.name}!</div>}
      onFailure={(error) => <div>Error: {error}</div>}
    />
  );
}

// Or use the hook
function MyComponentWithHook({ userData }) {
  const { isLoading, isSuccess, value, error } = useAsyncData(userData);

  if (isLoading) return <div>Loading...</div>;
  if (isSuccess) return <div>Welcome, {value?.name}!</div>;
  if (error) return <div>Error: {error}</div>;
  return null;
}
```

### With Async Middleware

```typescript
import { createAsyncDataThunk } from './redux/async-data-middleware';

const fetchUserThunk = createAsyncDataThunk(
  () => fetch('/api/user').then(r => r.json()),
  (user) => userActions.success(user),
  (error) => userActions.failure(error)
);

// Dispatch the thunk
store.dispatch(fetchUserThunk);
```

## API Reference

### Factory Functions

- `asyncData.notAsked<T, E>()`: Create NotAsked state
- `asyncData.loading<T, E>()`: Create Loading state
- `asyncData.success<T, E>(payload: T)`: Create Success state
- `asyncData.failure<T, E>(error: E)`: Create Failure state

### Type Guards

- `isNotAsked(data)`: Check if state is NotAsked
- `isLoading(data)`: Check if state is Loading
- `isSuccess(data)`: Check if state is Success
- `isFailure(data)`: Check if state is Failure

### Utility Functions

- `getAsyncDataValue(data)`: Extract value from Success state
- `getAsyncDataError(data)`: Extract error from Failure state
- `isAsyncDataPending(data)`: Check if operation is pending
- `isAsyncDataSettled(data)`: Check if operation is settled
- `foldAsyncData(onNotAsked, onLoading, onSuccess, onFailure)(data)`: Pattern matching
- `mapAsyncData(f)(data)`: Transform Success values
- `chainAsyncData(f)(data)`: Compose async operations

## Testing

Run the test suite:

```bash
npm test tests/async-data-adt.test.ts
```

## Best Practices

1. **Always use type guards** before accessing state-specific properties
2. **Use fold for exhaustive pattern matching** to ensure all cases are handled
3. **Leverage map and chain** for composing operations
4. **Use selectors** to access state in components
5. **Handle errors explicitly** in the Failure case

## Examples

See `src/examples/` for complete working examples:

- `user-example.ts`: Basic usage with User data
- `api-integration-example.ts`: Integration with API calls

## License

MIT
