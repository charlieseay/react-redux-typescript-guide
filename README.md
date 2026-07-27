# Async Data Modeling with ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation completed successfully with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utility functions
- `src/redux/async-data-reducer.ts` - Redux reducer for managing async data state
- `src/redux/async-data-thunk.ts` - Redux thunk utilities for async operations
- `src/redux/async-data-selectors.ts` - Redux selectors for accessing state

### Components
- `src/components/AsyncDataComponent.tsx` - React component for rendering async data

### Examples
- `src/examples/user-data-example.ts` - User data modeling example
- `src/examples/todo-example.ts` - Todo data modeling example

### Tests
- `tests/async-data-adt.test.ts` - Comprehensive test suite

## Usage

### Basic ADT Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const userData = success({ id: 1, name: 'John' });

const message = fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error}`,
  (user) => `Hello, ${user.name}`
)(userData);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { selectData, selectIsLoading } from './redux/async-data-selectors';

const asyncDataReducer = createAsyncDataReducer();
const data = selectData(state);
const isLoading = selectIsLoading(state);
```

### With React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error.message} />}
  onSuccess={(user) => <UserProfile user={user} />}
/>
```

## API Reference

### Constructors
- `notAsked<E, A>(): RemoteData<E, A>`
- `loading<E, A>(): RemoteData<E, A>`
- `success<E, A>(data: A): RemoteData<E, A>`
- `failure<E, A>(error: E): RemoteData<E, A>`

### Type Guards
- `isNotAsked<E, A>(rd: RemoteData<E, A>): boolean`
- `isLoading<E, A>(rd: RemoteData<E, A>): boolean`
- `isSuccess<E, A>(rd: RemoteData<E, A>): boolean`
- `isFailure<E, A>(rd: RemoteData<E, A>): boolean`

### Combinators
- `fold<E, A, B>(...): (rd: RemoteData<E, A>) => B`
- `map<E, A, B>(f: (a: A) => B): (rd: RemoteData<E, A>) => RemoteData<E, B>`
- `bind<E, A, B>(f: (a: A) => RemoteData<E, B>): (rd: RemoteData<E, A>) => RemoteData<E, B>`
- `getOrElse<E, A>(defaultValue: A): (rd: RemoteData<E, A>) => A`
- `mapError<E, F, A>(f: (e: E) => F): (rd: RemoteData<E, A>) => RemoteData<F, A>`

## Benefits

1. **Type Safety**: Compile-time guarantees about async state
2. **Exhaustiveness**: Pattern matching ensures all cases are handled
3. **Composability**: Easy to combine and chain operations
4. **Testability**: Pure functions are easy to test
5. **Maintainability**: Clear intent and structure

## Testing

Run tests with:

```bash
npm test tests/async-data-adt.test.ts
```
