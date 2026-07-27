# Async Data ADT (Algebraic Data Type)

This is a production-ready implementation of modeling async data using Algebraic Data Types in TypeScript with Redux.

## Overview

The `AsyncData` ADT provides a type-safe way to represent asynchronous operations with four states:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Files

### Core

- `src/redux/async-data-adt.ts` - Core ADT definition with type guards and utility functions
- `src/redux/async-data-reducer.ts` - Redux reducer factory and action creators
- `src/redux/async-data-selectors.ts` - Selector factory for accessing async data
- `src/redux/async-data-thunk.ts` - Thunk factory for async operations with retry logic

### UI

- `src/components/AsyncDataComponent.tsx` - React component for rendering async data states

### Examples & Tests

- `examples/user-async-data.example.ts` - Complete example of modeling user data
- `tests/async-data-adt.test.ts` - Comprehensive test suite

## Usage

### Basic Setup

```typescript
import { AsyncData } from './redux/async-data-adt';
import { createAsyncDataReducer } from './redux/async-data-reducer';

interface User {
  id: number;
  name: string;
}

const initialState: AsyncData<User> = { type: 'NotAsked' };
const userReducer = createAsyncDataReducer<User>(initialState);
```

### Creating Actions

```typescript
import { createAsyncDataActions } from './redux/async-data-reducer';

const userActions = createAsyncDataActions<User>();

// Dispatch actions
dispatch(userActions.request());
dispatch(userActions.success(userData));
dispatch(userActions.failure(error));
```

### Creating Selectors

```typescript
import { createAsyncDataSelectors } from './redux/async-data-selectors';

const userSelectors = createAsyncDataSelectors<User>(
  (state) => state.user
);

const user = userSelectors.selectData(state);
const error = userSelectors.selectError(state);
const isLoading = userSelectors.selectIsLoading(state);
```

### Creating Async Thunks

```typescript
import { createAsyncDataThunk } from './redux/async-data-thunk';

const fetchUser = (id: number) =>
  createAsyncDataThunk<User>(
    () => fetch(`/api/users/${id}`).then(r => r.json())
  )();

dispatch(fetchUser(1));
```

### Using in Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={asyncData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorAlert error={error} />}
/>
```

## Features

✅ Type-safe async state management
✅ Exhaustive pattern matching with `foldAsyncData`
✅ Functional composition with `mapAsyncData` and `flatMapAsyncData`
✅ Retry logic for failed operations
✅ React component for rendering async states
✅ Custom error types support
✅ Comprehensive test coverage
✅ Production-ready error handling

## Benefits

1. **Type Safety**: Compiler ensures all async states are handled
2. **Predictability**: Clear state transitions
3. **Composability**: Functional utilities for chaining operations
4. **Maintainability**: Centralized async logic
5. **Testability**: Pure functions and clear contracts
