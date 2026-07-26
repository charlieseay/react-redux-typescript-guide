# Async Data Modeling with ADT (Algebraic Data Type)

This module provides a production-ready implementation for modeling asynchronous data states using Algebraic Data Types (ADT) in Redux with TypeScript.

## Overview

The `RemoteData` ADT represents four possible states of an async operation:

- **NotAsked**: Operation has not been initiated
- **Loading**: Operation is in progress
- **Success**: Operation completed successfully with data
- **Failure**: Operation failed with an error

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Predictability**: Clear state transitions prevent impossible states
3. **Composability**: Functional operations (map, flatMap, fold) enable elegant data transformations
4. **Testability**: Pure functions make testing straightforward

## Usage

### Basic Setup

```typescript
import { RemoteData, asyncDataActions, asyncDataReducer } from './redux/async-data';

// In your store configuration
const store = createStore(
  combineReducers({
    asyncData: asyncDataReducer,
  })
);
```

### Dispatching Actions

```typescript
// Start loading
store.dispatch(asyncDataActions.request('users'));

// Success
store.dispatch(asyncDataActions.success('users', userData));

// Failure
store.dispatch(asyncDataActions.failure('users', error));

// Reset
store.dispatch(asyncDataActions.reset('users'));
```

### Selecting Data

```typescript
import { selectAsyncData, selectIsLoading, selectError } from './redux/async-data';

const state = store.getState();
const usersData = selectAsyncData(state.asyncData, 'users');
const isLoading = selectIsLoading(state.asyncData, 'users');
const error = selectError(state.asyncData, 'users');
```

### Pattern Matching

```typescript
const usersData = selectAsyncData(state.asyncData, 'users');

const result = RemoteData.fold(
  () => 'Not asked yet',
  () => 'Loading...',
  (users) => `Found ${users.length} users`,
  (error) => `Error: ${error.message}`,
  usersData
);
```

### Mapping and Transforming

```typescript
const usersData = selectAsyncData(state.asyncData, 'users');

// Transform the data
const userNames = RemoteData.map(
  (users) => users.map(u => u.name),
  usersData
);

// Chain operations
const firstUserName = RemoteData.flatMap(
  (users) => users.length > 0
    ? RemoteData.success(users[0].name)
    : RemoteData.failure(new Error('No users found')),
  usersData
);
```

### React Component Example

```typescript
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RemoteData, selectAsyncData, asyncDataActions } from './redux/async-data';

const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state) => selectAsyncData(state.asyncData, 'users'));

  useEffect(() => {
    dispatch(asyncDataActions.request('users'));
    fetchUsers()
      .then((data) => dispatch(asyncDataActions.success('users', data)))
      .catch((error) => dispatch(asyncDataActions.failure('users', error)));
  }, [dispatch]);

  return RemoteData.fold(
    () => <div>Click to load users</div>,
    () => <div>Loading...</div>,
    (users) => (
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    ),
    (error) => <div>Error: {error.message}</div>,
    usersData
  );
};

export default UsersList;
```

## API Reference

### Constructors

- `RemoteData.notAsked<E, A>(): RemoteData<E, A>`
- `RemoteData.loading<E, A>(): RemoteData<E, A>`
- `RemoteData.success<E, A>(value: A): RemoteData<E, A>`
- `RemoteData.failure<E, A>(error: E): RemoteData<E, A>`

### Operations

- `RemoteData.map<E, A, B>(f: (a: A) => B, rd: RemoteData<E, A>): RemoteData<E, B>`
- `RemoteData.flatMap<E, A, B>(f: (a: A) => RemoteData<E, B>, rd: RemoteData<E, A>): RemoteData<E, B>`
- `RemoteData.fold<E, A, B>(onNotAsked, onLoading, onSuccess, onFailure, rd): B`
- `RemoteData.getOrElse<E, A>(defaultValue: A, rd: RemoteData<E, A>): A`

### Type Guards

- `RemoteData.isSuccess<E, A>(rd: RemoteData<E, A>): boolean`
- `RemoteData.isFailure<E, A>(rd: RemoteData<E, A>): boolean`
- `RemoteData.isLoading<E, A>(rd: RemoteData<E, A>): boolean`
- `RemoteData.isNotAsked<E, A>(rd: RemoteData<E, A>): boolean`

## Testing

Run the test suite:

```bash
npm test -- src/redux/async-data/__tests__
```

## References

- [Elm RemoteData](https://package.elm-lang.org/packages/krisajenkins/remotedata/latest/)
- [Functional Programming in TypeScript](https://www.typescriptlang.org/docs/handbook/advanced-types.html)
