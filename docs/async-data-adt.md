# Modeling Async Data with ADT (Algebraic Data Type)

This guide demonstrates how to model asynchronous data operations using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The `AsyncData` ADT provides a type-safe way to represent the four possible states of an async operation:

1. **NotAsked** - Initial state, no request has been made
2. **Loading** - Request is in progress
3. **Success** - Request completed successfully with data
4. **Failure** - Request failed with an error

## Benefits

- **Type Safety**: Compiler ensures all states are handled
- **Exhaustiveness Checking**: TypeScript warns if you forget to handle a state
- **Immutability**: Each state is immutable by design
- **Composability**: Easy to combine and transform async operations
- **No Null/Undefined**: Eliminates null/undefined bugs

## Basic Usage

### Defining State

```typescript
import { AsyncData } from './redux/async-data';

interface User {
  id: string;
  name: string;
  email: string;
}

type UserState = AsyncData<Error, User>;
```

### Creating Values

```typescript
import { notAsked, loading, success, failure } from './redux/async-data';

const initialState: UserState = notAsked();
const loadingState: UserState = loading();
const successState: UserState = success({ id: '1', name: 'John', email: 'john@example.com' });
const failureState: UserState = failure(new Error('Network error'));
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure, isNotAsked } from './redux/async-data';

if (isSuccess(userState)) {
  console.log(userState.value); // User
} else if (isLoading(userState)) {
  console.log('Loading...');
} else if (isFailure(userState)) {
  console.log(userState.error); // Error
}
```

### Pattern Matching with Fold

```typescript
import { fold } from './redux/async-data';

const message = fold({
  onNotAsked: () => 'Not started',
  onLoading: () => 'Loading...',
  onSuccess: (user) => `Hello, ${user.name}!`,
  onFailure: (error) => `Error: ${error.message}`,
})(userState);
```

### Transforming Values

```typescript
import { map } from './redux/async-data';

const userNames = map((user) => user.name)(userState);
```

### Extracting Values

```typescript
import { getOrElse } from './redux/async-data';

const user = getOrElse({ id: '', name: 'Unknown', email: '' })(userState);
```

## Redux Integration

### Reducer

```typescript
import { createAsyncDataReducer } from './redux/async-data';

const userReducer = createAsyncDataReducer<Error, User>();
```

### Handling Actions

```typescript
const state = userReducer(undefined, fetchRequest());
// state.type === 'Loading'

const state = userReducer(state, fetchSuccess(userData));
// state.type === 'Success' && state.value === userData

const state = userReducer(state, fetchFailure(error));
// state.type === 'Failure' && state.error === error
```

### Selectors

```typescript
import {
  selectIsLoading,
  selectIsSuccess,
  selectData,
  selectError,
} from './redux/async-data';

const isLoading = selectIsLoading(state.user);
const user = selectData(state.user);
const error = selectError(state.user);
```

## React Component Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fold } from './redux/async-data';

const UserComponent: React.FC = () => {
  const dispatch = useDispatch();
  const userState = useSelector((state) => state.user);

  React.useEffect(() => {
    dispatch(fetchUserRequest());
  }, [dispatch]);

  return fold({
    onNotAsked: () => <div>Not started</div>,
    onLoading: () => <div>Loading...</div>,
    onSuccess: (user) => <div>Hello, {user.name}!</div>,
    onFailure: (error) => <div>Error: {error.message}</div>,
  })(userState);
};
```

## Advanced Patterns

### Chaining Operations

```typescript
const result = map((user) => user.name)(userState);
const result2 = map((name) => name.toUpperCase())(result);
```

### Converting to Either

```typescript
import { toEither } from './redux/async-data';

const either = toEither(userState);
// Either<Error, User>
```

## Testing

See `__tests__` directory for comprehensive test examples.

## References

- [Algebraic Data Types](https://en.wikipedia.org/wiki/Algebraic_data_type)
- [fp-ts Documentation](https://gcanti.github.io/fp-ts/)
- [Discriminated Unions in TypeScript](https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions)
