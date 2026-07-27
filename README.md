# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of asynchronous operations:

- **NotAsked**: Data has not been requested yet
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Files

### Core

- `src/redux/async-data-adt.ts` - Core ADT definitions, type guards, and utility functions
- `src/redux/async-data-reducer.ts` - Redux reducer for managing AsyncData state
- `src/redux/async-data-thunk.ts` - Thunk creators for async operations

### Components

- `src/components/AsyncDataComponent.tsx` - React component for rendering AsyncData states

### Examples & Tests

- `src/examples/user-example.ts` - Example usage with User data
- `src/tests/async-data-adt.test.ts` - Comprehensive test suite

## Usage

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const data = success({ name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (user) => `Hello ${user.name}`,
  (error) => `Error: ${error.message}`
)(data);
```

### With Redux

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUsers = createAsyncThunk<User[]>(
  () => fetch('/api/users').then(r => r.json())
);

function MyComponent() {
  const dispatch = useDispatch();
  const asyncData = useSelector(state => state.users.data);

  useEffect(() => {
    dispatch(fetchUsers);
  }, [dispatch]);

  return (
    <AsyncDataComponent
      asyncData={asyncData}
      onLoading={() => <div>Loading...</div>}
      onSuccess={(users) => <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>}
      onFailure={(error) => <div>Error: {error.message}</div>}
    />
  );
}
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure } from './redux/async-data-adt';

if (isSuccess(asyncData)) {
  console.log(asyncData.data);
} else if (isLoading(asyncData)) {
  console.log('Still loading...');
}
```

## Benefits

1. **Type Safety**: Compile-time guarantees about state shape
2. **Exhaustiveness Checking**: TypeScript ensures all cases are handled
3. **Composability**: Utility functions like `map`, `chain`, and `fold` enable functional composition
4. **Clarity**: Explicit representation of async states eliminates ambiguity
5. **Error Handling**: Type-safe error representation

## API Reference

### Constructors

- `notAsked<T, E>(): AsyncData<T, E>`
- `loading<T, E>(): AsyncData<T, E>`
- `success<T, E>(data: T): AsyncData<T, E>`
- `failure<T, E>(error: E): AsyncData<T, E>`

### Type Guards

- `isNotAsked<T, E>(ad: AsyncData<T, E>): boolean`
- `isLoading<T, E>(ad: AsyncData<T, E>): boolean`
- `isSuccess<T, E>(ad: AsyncData<T, E>): boolean`
- `isFailure<T, E>(ad: AsyncData<T, E>): boolean`

### Utility Functions

- `fold<T, E, R>(...handlers): (ad: AsyncData<T, E>) => R` - Pattern matching
- `map<T, E, U>(f: (data: T) => U): (ad: AsyncData<T, E>) => AsyncData<U, E>` - Functor map
- `chain<T, E, U>(f: (data: T) => AsyncData<U, E>): (ad: AsyncData<T, E>) => AsyncData<U, E>` - Monadic bind
- `getOrElse<T, E>(defaultValue: T): (ad: AsyncData<T, E>) => T` - Extract with default
- `toNullable<T, E>(ad: AsyncData<T, E>): T | null` - Convert to nullable
