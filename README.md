# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types.

## Overview

The `AsyncData` ADT represents four possible states of async operations:

- **NotAsked**: The data hasn't been requested yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

## Features

- ✅ Type-safe state management
- ✅ Exhaustive pattern matching with `fold`
- ✅ Functional utilities (`map`, `flatMap`, `getOrElse`)
- ✅ Type guards for runtime checks
- ✅ Integration with Redux Toolkit
- ✅ React hooks for easy consumption
- ✅ Component wrapper for rendering

## Usage

### Basic ADT Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const data = success<string>('Hello World');

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (value) => `Got: ${value}`,
  (error) => `Error: ${error}`,
  data
);

console.log(result); // 'Got: Hello World'
```

### With Redux

```typescript
import { createAsyncThunk } from '@reduxjs/toolkit';
import { createAsyncDataSlice } from './redux/async-data-slice';

const fetchData = createAsyncThunk('data/fetch', async () => {
  return await api.getData();
});

const dataSlice = createAsyncDataSlice('data', fetchData);
```

### In React Components

```typescript
import { useAsyncData } from './hooks/useAsyncData';
import { AsyncDataComponent } from './components/AsyncDataComponent';

const MyComponent = () => {
  const { data } = useAsyncData((state) => state.data.data);

  return (
    <AsyncDataComponent
      data={data}
      onLoading={() => <div>Loading...</div>}
      onSuccess={(value) => <div>{value}</div>}
      onFailure={(error) => <div>Error: {error.message}</div>}
    />
  );
};
```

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

- `fold<T, E, R>(...handlers, ad): R` - Pattern matching
- `map<T, E, U>(f, ad): AsyncData<U, E>` - Transform success value
- `flatMap<T, E, U>(f, ad): AsyncData<U, E>` - Monadic bind
- `getOrElse<T, E>(default, ad): T` - Extract value or default
- `toUndefined<T, E>(ad): T | undefined` - Convert to optional

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Functional utilities enable elegant transformations
4. **Testability**: Pure functions are easy to test
5. **Maintainability**: Clear intent and structure

## Testing

Run tests with:

```bash
npm test
```

See `tests/async-data-adt.test.ts` for comprehensive examples.
