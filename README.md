# Async Data Modeling with ADT

This implementation provides a production-ready solution for modeling asynchronous data using Algebraic Data Types (ADT) in Redux with TypeScript.

## Overview

The `AsyncData` ADT represents four possible states of an asynchronous operation:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Files

### Core Files

- **`src/redux/async-data-adt.ts`**: Core ADT definition with type guards and utility functions
- **`src/redux/async-data-reducer.ts`**: Redux reducer and actions for managing async data state
- **`src/redux/async-data-thunk.ts`**: Thunk middleware for handling async operations
- **`src/redux/store.ts`**: Redux store configuration example

### Components & Hooks

- **`src/components/AsyncDataExample.tsx`**: Example React component using AsyncData
- **`src/hooks/useAsyncData.ts`**: Custom hook for using AsyncData in components

### Tests

- **`tests/async-data-adt.test.ts`**: Unit tests for ADT functions
- **`tests/async-data-reducer.test.ts`**: Unit tests for reducer

## Usage

### Basic Setup

```typescript
import { AsyncData } from './redux/async-data-adt';
import { createAsyncDataReducer } from './redux/async-data-reducer';

// Define your data type
interface User {
  id: number;
  name: string;
}

// Create reducer
const usersReducer = createAsyncDataReducer<User[], string>(AsyncData.notAsked());
```

### Using in Components

```typescript
import { useAsyncData } from './hooks/useAsyncData';

const MyComponent = () => {
  const { data, isLoading, isSuccess, isFailure, fetch } = useAsyncData(
    (state) => state.users,
    {
      request: async () => {
        const response = await fetch('/api/users');
        return response.json();
      },
    }
  );

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {isSuccess && data.type === 'Success' && (
        <ul>
          {data.data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
      {isFailure && data.type === 'Failure' && <p>Error: {data.error}</p>}
      <button onClick={fetch}>Load Users</button>
    </div>
  );
};
```

### Pattern Matching with fold

```typescript
const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (data) => `Success: ${data}`,
  (error) => `Error: ${error}`,
  asyncData
);
```

## Features

- ✅ Type-safe async state management
- ✅ Exhaustive pattern matching with `fold`
- ✅ Functional utilities: `map`, `flatMap`, `mapError`
- ✅ Type guards for runtime safety
- ✅ Redux integration with thunks
- ✅ Custom React hooks
- ✅ Comprehensive test coverage
- ✅ Error handling and edge cases

## Benefits

1. **Type Safety**: Compiler ensures all states are handled
2. **Clarity**: Explicit representation of async states
3. **Composability**: Functional utilities for combining operations
4. **Maintainability**: Clear intent and reduced boilerplate
5. **Testability**: Pure functions and immutable data structures
