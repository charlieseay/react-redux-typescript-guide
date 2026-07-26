# Async Data ADT (Algebraic Data Type) Pattern

This implementation provides a production-ready pattern for modeling asynchronous data states in Redux using TypeScript and Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of asynchronous operations:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Files

### Core Files

- **`src/redux/async-data-adt.ts`**: Core ADT definition with type guards, constructors, and utility functions
- **`src/redux/async-data-reducer.ts`**: Redux reducer factory for managing async data state
- **`src/redux/async-data-thunk.ts`**: Thunk middleware integration for async operations
- **`src/components/AsyncDataComponent.tsx`**: React components for rendering async data states

### Example Files

- **`src/examples/user-example.ts`**: Complete example showing how to use the pattern with a User type
- **`src/examples/user-component-example.tsx`**: React component examples using the pattern

## Usage

### Basic ADT Usage

```typescript
import { AsyncData, success, failure, loading, notAsked, fold } from './redux/async-data-adt';

// Create async data states
const notAskedState: AsyncData<string> = notAsked();
const loadingState: AsyncData<string> = loading();
const successState: AsyncData<string> = success('Hello');
const failureState: AsyncData<string> = failure('Error occurred');

// Use fold for pattern matching
const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (data) => `Success: ${data}`,
  (error) => `Error: ${error}`
)(successState);
```

### Redux Integration

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncThunk } from './redux/async-data-thunk';

// Create a reducer for your data type
const userReducer = createAsyncDataReducer<User, UserError>();

// Create a thunk for async operations
const fetchUser = (userId: number) =>
  createAsyncThunk<User, UserError>(
    () => fetchUserFromAPI(userId),
    {
      onSuccess: (user) => console.log('User loaded:', user),
      onFailure: (error) => console.error('Failed:', error),
    }
  );
```

### React Component Usage

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent<User, UserError>
  asyncData={asyncData}
  onLoading={() => <div>Loading...</div>}
  onSuccess={(user) => <div>{user.name}</div>}
  onFailure={(error) => <div>Error: {error.message}</div>}
/>
```

## Benefits

1. **Type Safety**: Full TypeScript support with proper type inference
2. **Exhaustiveness Checking**: Compiler ensures all states are handled
3. **Composability**: Utility functions like `map`, `flatMap`, and `fold` for functional composition
4. **Reusability**: Generic reducer and thunk factories for any data type
5. **Error Handling**: Explicit error type support for better error management
6. **Testing**: Easy to test due to pure functions and immutable data structures

## API Reference

### Type Guards

- `isNotAsked(ad)`: Check if state is NotAsked
- `isLoading(ad)`: Check if state is Loading
- `isSuccess(ad)`: Check if state is Success
- `isFailure(ad)`: Check if state is Failure

### Constructors

- `notAsked()`: Create NotAsked state
- `loading()`: Create Loading state
- `success(data)`: Create Success state
- `failure(error)`: Create Failure state

### Utility Functions

- `fold(onNotAsked, onLoading, onSuccess, onFailure)`: Pattern matching
- `map(f)`: Transform success data
- `mapError(f)`: Transform error
- `flatMap(f)`: Chain async operations
- `getOrElse(defaultValue)`: Extract data or default
- `toMaybe(ad)`: Convert to nullable value
