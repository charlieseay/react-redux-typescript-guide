# AsyncData ADT - Modeling Async Data with Algebraic Data Types

This module provides a production-ready implementation of modeling asynchronous data using Algebraic Data Types (ADT) in TypeScript.

## Overview

The `AsyncData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Features

✅ **Type-safe**: Full TypeScript support with generic types
✅ **Exhaustive pattern matching**: Using the `fold` function
✅ **Functional composition**: `map`, `flatMap`, `mapError` operations
✅ **Type guards**: Runtime type checking with discriminated unions
✅ **Redux integration**: Ready-to-use with Redux
✅ **Well-tested**: Comprehensive test coverage

## Usage

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data';

const data = success(42);

const result = fold({
  onNotAsked: () => 'Not asked',
  onLoading: () => 'Loading...',
  onSuccess: (value) => `Got: ${value}`,
  onFailure: (error) => `Error: ${error}`,
})(data);

console.log(result); // "Got: 42"
```

### With Redux

```typescript
import { usersReducer } from './redux/async-data/reducer';
import { fetchUsersActions } from './redux/async-data/actions';

// In your component
const dispatch = useDispatch();
const users = useSelector((state) => state.users);

dispatch(fetchUsersActions.request());
```

### Functional Composition

```typescript
import { success, map, flatMap } from './redux/async-data';

const data = success(5);
const doubled = map((x) => x * 2)(data);
const result = flatMap((x) => success(x + 1))(doubled);
```

## API Reference

### Constructors

- `notAsked<E, A>(): AsyncData<E, A>`
- `loading<E, A>(): AsyncData<E, A>`
- `success<E, A>(value: A): AsyncData<E, A>`
- `failure<E, A>(error: E): AsyncData<E, A>`

### Type Guards

- `isNotAsked(data: AsyncData<E, A>): boolean`
- `isLoading(data: AsyncData<E, A>): boolean`
- `isSuccess(data: AsyncData<E, A>): boolean`
- `isFailure(data: AsyncData<E, A>): boolean`

### Operations

- `fold(handlers): (data: AsyncData<E, A>) => B` - Pattern matching
- `map(f): (data: AsyncData<E, A>) => AsyncData<E, B>` - Transform success value
- `mapError(f): (data: AsyncData<E, A>) => AsyncData<F, A>` - Transform error
- `flatMap(f): (data: AsyncData<E, A>) => AsyncData<E, B>` - Chain operations
- `getOrElse(defaultValue): (data: AsyncData<E, A>) => A` - Extract or default

## Benefits

1. **Eliminates null/undefined**: No more checking for null values
2. **Exhaustive pattern matching**: Compiler ensures all cases are handled
3. **Composable**: Chain operations with `map` and `flatMap`
4. **Type-safe**: Full TypeScript support prevents runtime errors
5. **Redux-friendly**: Integrates seamlessly with Redux patterns

## Testing

Run tests with:

```bash
npm test src/redux/async-data/__tests__/types.test.ts
```
