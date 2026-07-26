# AsyncData ADT - Modeling Async Operations

This guide demonstrates how to model asynchronous data operations using Algebraic Data Types (ADT) in TypeScript with Redux.

## Overview

The `AsyncData` type is an ADT that represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is currently in progress
- **Success**: The operation completed successfully with a value
- **Failure**: The operation failed with an error

## Type Definition

```typescript
type AsyncData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; value: A }
  | { type: 'Failure'; error: E };
```

## Usage

### Creating AsyncData Values

```typescript
import { notAsked, loading, success, failure } from './redux/async-data';

const initial = notAsked<Error, User[]>();
const inProgress = loading<Error, User[]>();
const completed = success<Error, User[]>([{ id: '1', name: 'John' }]);
const failed = failure<Error, User[]>(new Error('Network error'));
```

### Type Guards

```typescript
import { isLoading, isSuccess, isFailure, isNotAsked } from './redux/async-data';

if (isLoading(data)) {
  // Show loading spinner
}

if (isSuccess(data)) {
  // Use data.value
}

if (isFailure(data)) {
  // Show error: data.error
}
```

### Pattern Matching with Fold

```typescript
import { fold } from './redux/async-data';

const render = fold<Error, User[], React.ReactNode>(
  () => <p>Not started</p>,
  () => <Spinner />,
  (users) => <UserList users={users} />,
  (error) => <ErrorMessage error={error} />
);

const element = render(asyncData);
```

### Mapping and Transforming

```typescript
import { map, flatMap, mapError } from './redux/async-data';

// Transform the success value
const doubled = map<Error, number, number>((x) => x * 2)(success(5));

// Chain async operations
const chained = flatMap<Error, number, string>(
  (x) => success(x.toString())
)(success(42));

// Transform the error
const errorMsg = mapError<Error, string, number>(
  (e) => e.message
)(failure(new Error('Failed')));
```

### Redux Integration

```typescript
import { createAsyncDataReducer, asyncDataActions } from './redux/async-data';

// Create a reducer
const usersReducer = createAsyncDataReducer<Error, User[]>(notAsked());

// Dispatch actions
dispatch(asyncDataActions.request()); // Sets to Loading
dispatch(asyncDataActions.success(users)); // Sets to Success
dispatch(asyncDataActions.failure(error)); // Sets to Failure
dispatch(asyncDataActions.reset()); // Sets to NotAsked
```

### Selectors

```typescript
import {
  selectAsyncDataLoading,
  selectAsyncDataValue,
  selectAsyncDataError,
} from './redux/async-data';

const isLoading = selectAsyncDataLoading(state.users);
const users = selectAsyncDataValue(state.users);
const error = selectAsyncDataError(state.users);
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Clarity**: Explicit representation of async states
5. **Testability**: Pure functions are easy to test

## Example Component

See `src/components/AsyncDataExample.tsx` for a complete working example.

## Testing

Run tests with:

```bash
npm test -- src/redux/async-data/__tests__/types.test.ts
```
