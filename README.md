# Async Data Modeling with ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Files

### Core ADT Implementation

- **`src/redux/async-data-adt.ts`**: Core ADT definitions and utility functions
  - Constructors: `notAsked()`, `loading()`, `failure()`, `success()`
  - Pattern matching: `fold()`
  - Type guards: `isNotAsked()`, `isLoading()`, `isFailure()`, `isSuccess()`
  - Transformations: `map()`, `flatMap()`
  - Utilities: `getOrElse()`, `getError()`

### Redux Integration

- **`src/redux/async-data-reducer.ts`**: Generic reducer factory for async data
- **`src/redux/async-data-thunk.ts`**: Thunk action creator for async operations
- **`src/redux/store.ts`**: Redux store configuration example

### React Components

- **`src/components/UserList.tsx`**: Example using `fold()` for pattern matching
- **`src/components/UserListWithGuards.tsx`**: Example using type guards

### Tests

- **`src/__tests__/async-data-adt.test.ts`**: Comprehensive test suite

## Usage

### Basic Setup

```typescript
import { RemoteData, notAsked, success, failure } from './redux/async-data-adt';

type MyData = RemoteData<Error, string>;

const initialState: MyData = notAsked();
```

### Pattern Matching with Fold

```typescript
const result = fold(
  () => <div>Not asked</div>,
  () => <div>Loading...</div>,
  (error) => <div>Error: {error.message}</div>,
  (data) => <div>{data}</div>,
  remoteData
);
```

### Type Guards

```typescript
if (isSuccess(remoteData)) {
  console.log(remoteData.data);
}

if (isFailure(remoteData)) {
  console.log(remoteData.error);
}
```

### Transformations

```typescript
const doubled = map((n) => n * 2, success(21));
const result = flatMap((n) => success(n * 2), doubled);
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Composability**: Functional transformations with `map()` and `flatMap()`
3. **Clarity**: Explicit representation of async states
4. **Testability**: Pure functions are easy to test
5. **Maintainability**: Clear separation of concerns

## Error Handling

The implementation includes comprehensive error handling:

- Async operations catch errors and dispatch failure actions
- Custom error transformation via `onError` callback
- Type-safe error access via `getError()`

## Testing

Run tests with:

```bash
npm test
```

All ADT operations are thoroughly tested including edge cases.
