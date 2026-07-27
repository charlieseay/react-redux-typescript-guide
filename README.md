# Async Data Modeling with ADT

This implementation provides a production-ready Algebraic Data Type (ADT) for modeling asynchronous data states in Redux applications.

## Overview

The `RemoteData<E, A>` type represents four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error of type `E`
- **Success**: The operation succeeded with data of type `A`

## Features

### Type Safety
- Exhaustive pattern matching ensures all states are handled
- TypeScript compiler prevents invalid state transitions
- Generic error and data types for flexibility

### Composability
- `map`: Transform success data
- `flatMap`: Chain async operations
- `fold`: Pattern match on all states

### Utilities
- `isLoading`, `isSuccess`, `isFailure`, `isNotAsked`: State predicates
- `getOrElse`: Extract data with default fallback
- `getError`: Extract error if present

## Usage

### Basic Setup

```typescript
import { RemoteData, success, loading, failure } from './redux/async-data-adt';

type User = { id: number; name: string };
type ApiError = { code: string; message: string };

const userState: RemoteData<ApiError, User> = loading();
```

### Pattern Matching

```typescript
import { fold } from './redux/async-data-adt';

const message = fold(
  () => 'Not loaded',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `Hello, ${user.name}`
)(userState);
```

### Transforming Data

```typescript
import { map } from './redux/async-data-adt';

const userNames = map((user) => user.name)(userState);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

const userReducer = createAsyncDataReducer<ApiError, User>();

const fetchUser = createAsyncDataThunk<ApiError, User, RootState>(
  async () => {
    const response = await fetch('/api/users/1');
    return response.json();
  },
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error',
  })
);
```

### In React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  remoteData={userState}
  onLoading={() => <Spinner />}
  onFailure={(error) => <ErrorMessage error={error} />}
  onSuccess={(user) => <UserCard user={user} />}
/>
```

## Benefits

1. **Eliminates Invalid States**: Impossible states cannot be represented
2. **Compiler-Enforced Handling**: All cases must be handled
3. **Better Error Handling**: Errors are first-class citizens
4. **Improved Testability**: Pure functions are easy to test
5. **Self-Documenting**: Types clearly express intent

## Testing

Run the test suite:

```bash
npm test -- src/examples/user-example.test.ts
```

## References

- [Elm RemoteData](https://package.elm-lang.org/packages/krisajenkins/remotedata/latest/)
- [Algebraic Data Types](https://en.wikipedia.org/wiki/Algebraic_data_type)
- [TypeScript Discriminated Unions](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html#discriminated-unions)
