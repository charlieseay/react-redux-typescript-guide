# Async Data ADT (Algebraic Data Type) Pattern

This implementation provides a production-ready pattern for modeling asynchronous data states in Redux using TypeScript and Algebraic Data Types.

## Overview

The ADT pattern models async data as a discriminated union with four states:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Files

### Core Files

- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer and action creators
- `src/redux/async-data-thunk.ts` - Thunk middleware integration
- `src/redux/async-data-selectors.ts` - Selector utilities

### Components

- `src/components/AsyncDataComponent.tsx` - Reusable React component for rendering async data

### Examples

- `src/examples/user-example.ts` - Complete example with User data type
- `src/examples/AsyncDataExample.tsx` - React component example

## Usage

### Basic Setup

```typescript
import { AsyncData, notAsked, loading, success, failure } from './redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

interface User {
  id: number;
  name: string;
}

type UserError = string;

// Create reducer
const userReducer = createAsyncDataReducer<User, UserError>(notAsked());

// Create actions
const userActions = createAsyncDataActions<User, UserError>();
```

### Using Thunks

```typescript
import { createAsyncDataThunk } from './redux/async-data-thunk';

const fetchUser = (id: number) =>
  createAsyncDataThunk<User, UserError>(
    () => fetch(`/api/users/${id}`).then(r => r.json()),
    (error) => error.message
  );

// Dispatch in component
dispatch(fetchUser(1));
```

### In React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent<User, UserError>
  data={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### Using Selectors

```typescript
import { selectAsyncDataIsLoading, selectAsyncDataValue } from './redux/async-data-selectors';

const isLoading = selectAsyncDataIsLoading(userData);
const user = selectAsyncDataValue(userData);
```

## Benefits

1. **Type Safety**: Full TypeScript support with discriminated unions
2. **Exhaustiveness Checking**: Compiler ensures all states are handled
3. **Composability**: Utilities like `map`, `chain`, and `fold` for functional composition
4. **Reusability**: Generic reducer and thunk creators for any async data
5. **Error Handling**: Explicit error type parameter for custom error types
6. **No Undefined States**: Impossible to have loading + success simultaneously

## Error Handling

Custom error types are supported:

```typescript
interface ApiError {
  code: number;
  message: string;
}

const errorHandler = (error: unknown): ApiError => {
  if (error instanceof Error) {
    return { code: 500, message: error.message };
  }
  return { code: 500, message: 'Unknown error' };
};

const fetchData = createAsyncDataThunk<Data, ApiError>(
  apiCall,
  errorHandler
);
```
