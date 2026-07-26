# Async Data ADT (Algebraic Data Type)

This is a production-ready implementation of modeling async data using Algebraic Data Types (ADT) in TypeScript for React-Redux applications.

## Overview

The `AsyncData` ADT provides a type-safe way to model asynchronous operations with four distinct states:

- **NotAsked**: The async operation hasn't been initiated yet
- **Loading**: The async operation is in progress
- **Success**: The async operation completed successfully with data
- **Failure**: The async operation failed with an error

## Features

✅ Type-safe state management  
✅ Exhaustive pattern matching with `fold`  
✅ Functional utilities (`map`, `flatMap`, `mapError`)  
✅ Type guards for runtime safety  
✅ Redux integration (reducers, actions, selectors)  
✅ React hooks support  
✅ Middleware for async thunks  
✅ Comprehensive test coverage  

## Installation

Copy the files from `src/redux/` to your project.

## Usage

### Basic Setup

```typescript
import { AsyncData } from './redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from './redux/async-data-reducer';

// Define your data type
interface User {
  id: number;
  name: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create actions
const userActions = createAsyncDataActions<User, ApiError>('USER');

// Create reducer
const userReducer = createAsyncDataReducer<User, ApiError>({ type: 'NotAsked' });
```

### In Components

```typescript
import { useAsyncData } from './redux/async-data-hooks';
import { fold } from './redux/async-data-adt';

const UserComponent: React.FC = () => {
  const { data, isLoading, value, error } = useAsyncData(
    (state) => state.user
  );

  return fold(
    () => <div>Not asked yet</div>,
    () => <div>Loading...</div>,
    (user) => <div>{user.name}</div>,
    (error) => <div>Error: {error.message}</div>,
    data
  );
};
```

### Selectors

```typescript
import {
  selectAsyncDataLoading,
  selectAsyncDataValue,
  selectAsyncDataError,
} from './redux/async-data-selectors';

const loading = selectAsyncDataLoading(state.user);
const user = selectAsyncDataValue(state.user);
const error = selectAsyncDataError(state.user);
```

### Utilities

```typescript
import { map, flatMap, getOrElse, toMaybe } from './redux/async-data-adt';

// Transform data
const doubled = map((x) => x * 2, AsyncData.success(21));

// Chain operations
const result = flatMap(
  (user) => AsyncData.success(user.name),
  AsyncData.success({ id: 1, name: 'John' })
);

// Get value with default
const value = getOrElse(0, AsyncData.loading<number>());

// Convert to nullable
const maybe = toMaybe(AsyncData.success(42));
```

## File Structure

```
src/
├── redux/
│   ├── async-data-adt.ts              # Core ADT definition
│   ├── async-data-reducer.ts          # Redux reducer factory
│   ├── async-data-selectors.ts        # Redux selectors
│   ├── async-data-middleware.ts       # Redux middleware
│   └── async-data-hooks.ts            # React hooks
├── examples/
│   ├── user-async-data.example.ts     # Example setup
│   └── user-async-data.component.tsx  # Example component
└── tests/
    └── async-data-adt.test.ts         # Unit tests
```

## API Reference

### Constructors

- `AsyncData.notAsked<T, E>(): AsyncData<T, E>`
- `AsyncData.loading<T, E>(): AsyncData<T, E>`
- `AsyncData.success<T, E>(data: T): AsyncData<T, E>`
- `AsyncData.failure<T, E>(error: E): AsyncData<T, E>`

### Type Guards

- `isNotAsked<T, E>(data: AsyncData<T, E>): boolean`
- `isLoading<T, E>(data: AsyncData<T, E>): boolean`
- `isSuccess<T, E>(data: AsyncData<T, E>): boolean`
- `isFailure<T, E>(data: AsyncData<T, E>): boolean`

### Utilities

- `fold<T, E, R>(onNotAsked, onLoading, onSuccess, onFailure, data): R`
- `map<T, E, U>(fn, data): AsyncData<U, E>`
- `mapError<T, E, F>(fn, data): AsyncData<T, F>`
- `flatMap<T, E, U>(fn, data): AsyncData<U, E>`
- `getOrElse<T, E>(defaultValue, data): T`
- `toMaybe<T, E>(data): T | null`

## Testing

Run the test suite:

```bash
npm test -- async-data-adt.test.ts
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Clarity**: Code intent is explicit and self-documenting
4. **Composability**: Utilities enable functional composition
5. **Testability**: Pure functions are easy to test

## References

- [Algebraic Data Types](https://en.wikipedia.org/wiki/Algebraic_data_type)
- [Discriminated Unions](https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions)
- [Functional Programming in TypeScript](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)
