# Async Data ADT (Algebraic Data Type)

This guide demonstrates how to model async data using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The `AsyncData` type represents four possible states of asynchronous operations:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Success**: Request completed successfully with data
- **Failure**: Request failed with an error

## Core Types

```typescript
type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };
```

## Usage

### Creating AsyncData

```typescript
import { notAsked, loading, success, failure } from './redux/async-data-adt';

const state1 = notAsked<User>();
const state2 = loading<User>();
const state3 = success<User>({ id: 1, name: 'John' });
const state4 = failure<User>({ code: 'ERROR', message: 'Failed' });
```

### Type Guards

```typescript
import { isLoading, isSuccess, isFailure } from './redux/async-data-adt';

if (isSuccess(asyncData)) {
  console.log(asyncData.data);
}
```

### Folding (Pattern Matching)

```typescript
import { fold } from './redux/async-data-adt';

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (data) => `Success: ${data.name}`,
  (error) => `Error: ${error.message}`
)(asyncData);
```

### Mapping

```typescript
import { map, flatMap } from './redux/async-data-adt';

const mapped = map((user) => user.name)(asyncData);
const flatMapped = flatMap((user) => success(user.id))(asyncData);
```

### In React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent<User>
  data={asyncData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### In Redux Selectors

```typescript
import {
  selectIsLoading,
  selectData,
  selectError,
} from './redux/async-data-selectors';

const isLoading = useSelector(selectIsLoading);
const user = useSelector(selectData);
const error = useSelector(selectError);
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Clarity**: Explicit state representation
5. **Testability**: Pure functions are easy to test

## Files

- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer factory
- `src/redux/async-data-middleware.ts` - Middleware for async operations
- `src/redux/async-data-selectors.ts` - Redux selectors
- `src/components/AsyncDataComponent.tsx` - React component wrapper
- `src/examples/user-example.ts` - Example usage
- `src/examples/UserComponent.tsx` - Example React component
