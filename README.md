# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready solution for modeling asynchronous data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Reducer factory for async data
- `src/redux/async-data-selectors.ts` - Selectors for accessing async data
- `src/redux/async-data-thunk.ts` - Thunk factory for async operations

### React Components
- `src/components/AsyncDataComponent.tsx` - Reusable component for rendering async data

### Examples
- `src/examples/user-example.ts` - Pure TypeScript example
- `src/examples/react-component-example.tsx` - React component example

## Usage

### Basic ADT Operations

```typescript
import { success, loading, failure, fold } from './redux/async-data-adt';

const data = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error}`,
  (user) => `Hello, ${user.name}`
)(data);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

const userReducer = createAsyncDataReducer<ApiError, User>();

const fetchUser = createAsyncDataThunk<ApiError, User>(
  () => fetch('/api/user').then(r => r.json()),
  (error) => ({ code: 'FETCH_ERROR', message: error.message })
);
```

### With React Components

```typescript
<AsyncDataComponent
  data={userRemoteData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <ErrorMessage error={error} />}
  onSuccess={(user) => <UserCard user={user} />}
/>
```

## Benefits

1. **Type Safety**: Full TypeScript support with proper type inference
2. **Exhaustiveness Checking**: Compiler ensures all cases are handled
3. **Composability**: Functors, monads, and other functional patterns
4. **Predictability**: Explicit state representation
5. **Testability**: Pure functions and immutable data

## API Reference

### Constructors
- `notAsked<E, A>(): RemoteData<E, A>`
- `loading<E, A>(): RemoteData<E, A>`
- `failure<E, A>(error: E): RemoteData<E, A>`
- `success<E, A>(data: A): RemoteData<E, A>`

### Operations
- `fold<E, A, B>(...): (remoteData: RemoteData<E, A>) => B`
- `map<E, A, B>(f: (a: A) => B): (remoteData: RemoteData<E, A>) => RemoteData<E, B>`
- `flatMap<E, A, B>(f: (a: A) => RemoteData<E, B>): (remoteData: RemoteData<E, A>) => RemoteData<E, B>`
- `mapError<E, F, A>(f: (e: E) => F): (remoteData: RemoteData<E, A>) => RemoteData<F, A>`

### Predicates
- `isNotAsked<E, A>(remoteData: RemoteData<E, A>): boolean`
- `isLoading<E, A>(remoteData: RemoteData<E, A>): boolean`
- `isFailure<E, A>(remoteData: RemoteData<E, A>): boolean`
- `isSuccess<E, A>(remoteData: RemoteData<E, A>): boolean`

### Utilities
- `getOrElse<E, A>(defaultValue: A): (remoteData: RemoteData<E, A>) => A`
- `getError<E, A>(remoteData: RemoteData<E, A>): E | undefined`
