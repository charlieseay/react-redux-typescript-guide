# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready solution for modeling asynchronous data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities

### Redux Integration
- `src/redux/async-data-reducer.ts` - Generic reducer factory
- `src/redux/async-data-selectors.ts` - Selector utilities
- `src/redux/async-data-thunks.ts` - Thunk utilities

### React Components
- `src/components/AsyncDataComponent.tsx` - Reusable component for rendering async data

### Examples
- `src/examples/user-async-data.example.ts` - ADT usage examples
- `src/examples/user-redux.example.ts` - Redux integration examples

## Usage

### Basic ADT Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const data = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error}`,
  (user) => `Hello ${user.name}`,
)(data);
```

### Redux Integration

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunks';

const userReducer = createAsyncDataReducer<UserError, User>();

const fetchUser = createAsyncDataThunk<UserError, User>(
  () => fetch('/api/user').then(r => r.json()),
  (error) => 'NetworkError',
);
```

### React Component

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={remoteData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error} />}
  onSuccess={(user) => <UserCard user={user} />}
/>
```

## Benefits

1. **Type Safety**: Full TypeScript support with proper type inference
2. **Exhaustiveness Checking**: Compiler ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Reusability**: Generic utilities work with any data and error types
5. **Testability**: Pure functions are easy to test

## Error Handling

The implementation includes:
- Proper error propagation through the ADT
- Custom error handler support in thunks
- Type-safe error mapping
- Null-safe operations with sensible defaults
