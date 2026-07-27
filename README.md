# Async Data ADT (Algebraic Data Type)

This module provides a type-safe way to model asynchronous data states in Redux using Algebraic Data Types.

## Overview

The AsyncData ADT represents four possible states of asynchronous operations:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Installation

Copy the files from `src/redux/` to your project.

## Usage

### Basic Setup

```typescript
import { AsyncData, asyncData } from './redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';
import { createAsyncDataSelectors } from './redux/async-data-selectors';

interface User {
  id: number;
  name: string;
}

// Create actions
const userActions = createAsyncDataActions<User, string>('USER');

// Create reducer
const userReducer = createAsyncDataReducer<User, string>(asyncData.notAsked());

// Create selectors
const userSelectors = createAsyncDataSelectors<User, string>('user');
```

### Using Type Guards

```typescript
import { isSuccess, isFailure, isLoading } from './redux/async-data-adt';

const state: AsyncData<User> = asyncData.success({ id: 1, name: 'John' });

if (isSuccess(state)) {
  console.log('User:', state.data);
}

if (isFailure(state)) {
  console.error('Error:', state.error);
}

if (isLoading(state)) {
  console.log('Loading...');
}
```

### Using Fold for Pattern Matching

```typescript
import { foldAsyncData } from './redux/async-data-adt';

const message = foldAsyncData(userState, {
  notAsked: () => 'Click to load user',
  loading: () => 'Loading user...',
  success: (user) => `User: ${user.name}`,
  failure: (error) => `Error: ${error}`,
});
```

### Using in React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userState}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### Creating Async Thunks

```typescript
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUser = createAsyncThunk<User, string>(
  'USER',
  async () => {
    const response = await fetch('/api/user');
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },
  (error) => error instanceof Error ? error.message : 'Unknown error'
);

// Dispatch in your component
dispatch(fetchUser);
```

## API Reference

### Factory Functions

- `asyncData.notAsked<T, E>()` - Create NotAsked state
- `asyncData.loading<T, E>()` - Create Loading state
- `asyncData.success<T, E>(data: T)` - Create Success state
- `asyncData.failure<T, E>(error: E)` - Create Failure state

### Type Guards

- `isNotAsked(data)` - Check if state is NotAsked
- `isLoading(data)` - Check if state is Loading
- `isSuccess(data)` - Check if state is Success
- `isFailure(data)` - Check if state is Failure
- `isAsyncDataPending(data)` - Check if state is Loading or NotAsked

### Utility Functions

- `getAsyncDataValue(data)` - Extract value from Success state or null
- `getAsyncDataError(data)` - Extract error from Failure state or null
- `mapAsyncData(data, fn)` - Transform Success value
- `flatMapAsyncData(data, fn)` - Chain AsyncData operations
- `foldAsyncData(data, handlers)` - Pattern match on all states

## Benefits

1. **Type Safety**: Compile-time guarantees for state handling
2. **Exhaustiveness**: TypeScript ensures all states are handled
3. **Composability**: Functor and Monad operations for chaining
4. **Clarity**: Explicit state representation eliminates ambiguity
5. **Reusability**: Generic implementation works with any data type

## Testing

Run tests with:

```bash
npm test tests/async-data-adt.test.ts
```

## License

MIT
