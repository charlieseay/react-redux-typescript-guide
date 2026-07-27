# AsyncData ADT - Async Data Modeling with Algebraic Data Types

This module provides a production-ready implementation for modeling asynchronous data states using Algebraic Data Types (ADT) in Redux.

## Overview

The `AsyncData` type represents four possible states of an async operation:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Features

✅ Type-safe async state management  
✅ Functional programming patterns (map, chain, fold)  
✅ Comprehensive type guards  
✅ Redux integration with actions, reducers, and selectors  
✅ Middleware support for async operations  
✅ Full test coverage  

## Usage

### Basic Types

```typescript
import { AsyncData, success, failure, loading, notAsked } from './redux/async-data';

// Create states
const initialState: AsyncData<Error, User[]> = notAsked();
const loadingState: AsyncData<Error, User[]> = loading();
const successState: AsyncData<Error, User[]> = success([{ id: 1, name: 'John' }]);
const failureState: AsyncData<Error, User[]> = failure(new Error('Network error'));
```

### Type Guards

```typescript
import { isLoading, isSuccess, isFailure } from './redux/async-data';

if (isLoading(asyncData)) {
  // Show loading spinner
}

if (isSuccess(asyncData)) {
  // Use asyncData.data
}

if (isFailure(asyncData)) {
  // Show error: asyncData.error
}
```

### Functional Operations

```typescript
import { map, chain, fold, getOrElse } from './redux/async-data';

// Map over success value
const doubled = map((n: number) => n * 2)(success(5));

// Chain operations
const result = chain(
  (data) => success(data.length)
)(success([1, 2, 3]));

// Pattern matching
const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (err) => `Error: ${err.message}`,
  (data) => `Success: ${data}`
)(asyncData);

// Get value with default
const value = getOrElse('default')(asyncData);
```

### Redux Integration

```typescript
import { useDispatch, useSelector } from 'react-redux';
import {
  asyncDataThunk,
  selectData,
  selectIsLoading,
  selectError,
} from './redux/async-data';

function UsersList() {
  const dispatch = useDispatch();
  const users = useSelector(selectData('users'));
  const isLoading = useSelector(selectIsLoading('users'));
  const error = useSelector(selectError('users'));

  useEffect(() => {
    dispatch(
      asyncDataThunk('users', () =>
        fetch('/api/users').then((r) => r.json())
      )
    );
  }, [dispatch]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!users) return <div>No data</div>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### Store Configuration

```typescript
import { createStore, applyMiddleware, combineReducers } from 'redux';
import { asyncDataReducer, asyncDataMiddleware } from './redux/async-data';

const rootReducer = combineReducers({
  asyncData: asyncDataReducer,
});

const store = createStore(rootReducer, applyMiddleware(asyncDataMiddleware));
```

## API Reference

### Constructors

- `notAsked<E, A>(): AsyncData<E, A>`
- `loading<E, A>(): AsyncData<E, A>`
- `success<E, A>(data: A): AsyncData<E, A>`
- `failure<E, A>(error: E): AsyncData<E, A>`

### Type Guards

- `isNotAsked<E, A>(ad: AsyncData<E, A>): boolean`
- `isLoading<E, A>(ad: AsyncData<E, A>): boolean`
- `isSuccess<E, A>(ad: AsyncData<E, A>): boolean`
- `isFailure<E, A>(ad: AsyncData<E, A>): boolean`

### Functional Operations

- `fold<E, A, B>(...): (ad: AsyncData<E, A>) => B`
- `map<E, A, B>(f: (a: A) => B): (ad: AsyncData<E, A>) => AsyncData<E, B>`
- `chain<E, A, B>(f: (a: A) => AsyncData<E, B>): (ad: AsyncData<E, A>) => AsyncData<E, B>`
- `getOrElse<E, A>(defaultValue: A): (ad: AsyncData<E, A>) => A`

### Redux

- `asyncDataRequest(key: string): AsyncDataRequestAction`
- `asyncDataSuccess<A>(key: string, data: A): AsyncDataSuccessAction<A>`
- `asyncDataFailure(key: string, error: Error): AsyncDataFailureAction`
- `asyncDataReset(key: string): AsyncDataResetAction`
- `asyncDataThunk<A>(key: string, asyncFn: () => Promise<A>): AsyncDataThunkAction<A>`

### Selectors

- `selectAsyncData<A>(key: string): (state: AsyncDataState<A>) => AsyncData<Error, A>`
- `selectIsLoading<A>(key: string): (state: AsyncDataState<A>) => boolean`
- `selectIsSuccess<A>(key: string): (state: AsyncDataState<A>) => boolean`
- `selectIsFailure<A>(key: string): (state: AsyncDataState<A>) => boolean`
- `selectData<A>(key: string): (state: AsyncDataState<A>) => A | null`
- `selectError<A>(key: string): (state: AsyncDataState<A>) => Error | null`

## Testing

Run tests with:

```bash
npm test src/redux/async-data/__tests__
```

## Benefits

1. **Type Safety**: Compile-time guarantees about async state
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Functional operations enable elegant data transformations
4. **Predictability**: Pure functions make behavior easy to reason about
5. **Testability**: Each function is independently testable
