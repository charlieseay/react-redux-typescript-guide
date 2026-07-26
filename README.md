# Async Data ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `AsyncData` type represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with a value
- **Failure**: The operation failed with an error

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definition with type guards, constructors, and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Generic reducer factory for async data
- `src/redux/async-data-thunk.ts` - Thunk creator for async operations
- `src/redux/async-data-selectors.ts` - Selector functions for accessing async data

### React Components
- `src/components/AsyncDataComponent.tsx` - Reusable component for rendering async data

### Examples
- `src/examples/user-example.ts` - Example usage with User data type
- `src/examples/user-example.test.ts` - Comprehensive tests

## Usage

### Basic Pattern Matching

```typescript
import { fold, success } from './redux/async-data-adt';

const data = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (user) => `Hello, ${user.name}`,
  (error) => `Error: ${error.message}`,
  data
);
```

### Using with Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

const userReducer = createAsyncDataReducer<User, UserError>();

const fetchUser = (id: number) => createAsyncDataThunk<User, UserError>({
  onRequest: () => fetch(`/api/users/${id}`).then(r => r.json()),
  onSuccess: (user) => console.log('Loaded:', user),
  onFailure: (error) => console.error('Failed:', error),
});
```

### Using with React

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

## Type Safety

The implementation provides full TypeScript support with:
- Type guards for safe pattern matching
- Generic type parameters for custom data and error types
- Exhaustive pattern matching with fold function
- Compile-time safety for all operations

## Benefits

1. **Explicit State Management**: All async states are explicitly represented
2. **Type Safety**: Full TypeScript support prevents runtime errors
3. **Composability**: Functions like `map`, `flatMap`, and `fold` enable functional composition
4. **Reusability**: Generic reducer and thunk factories reduce boilerplate
5. **Testability**: Pure functions make testing straightforward
