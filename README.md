# Async Data ADT (Algebraic Data Type) Pattern

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Reducer factory for async data
- `src/redux/async-data-thunk.ts` - Thunk creator for async operations
- `src/redux/async-data-selectors.ts` - Selector functions

### React Components
- `src/components/AsyncDataComponent.tsx` - Reusable async data components

### Examples
- `src/examples/user-async-data.example.ts` - Basic ADT usage
- `src/examples/async-data-reducer.example.ts` - Reducer usage
- `src/examples/async-data-thunk.example.ts` - Thunk usage
- `src/examples/async-data-component.example.tsx` - Component usage

## Usage

### Basic ADT Usage

```typescript
import { RemoteData, success, loading, failure, fold } from './redux/async-data-adt';

const userData: RemoteData<Error, User> = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error.message}`,
  (user) => `User: ${user.name}`
)(userData);
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';
import { createAsyncDataThunk } from './redux/async-data-thunk';

const postsReducer = createAsyncDataReducer<PostError, Post[]>(notAsked());

const fetchPosts = createAsyncDataThunk(
  () => fetch('/api/posts').then(r => r.json()),
  {
    onError: (error) => new PostError(String(error))
  }
);
```

### With React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <ErrorMessage error={error} />}
  onSuccess={(user) => <UserProfile user={user} />}
/>
```

## Benefits

1. **Type Safety**: Full TypeScript support with proper type inference
2. **Exhaustive Pattern Matching**: Compiler ensures all cases are handled
3. **Composability**: Easily combine and transform async operations
4. **Testability**: Pure functions make testing straightforward
5. **Maintainability**: Clear separation of concerns and explicit state handling

## Error Handling

The ADT pattern provides built-in error handling:

```typescript
const mapError = <E, F, A>(f: (e: E) => F) => (rd: RemoteData<E, A>): RemoteData<F, A>
const flatMap = <E, A, B>(f: (a: A) => RemoteData<E, B>) => (rd: RemoteData<E, A>): RemoteData<E, B>
```

## Testing

All functions are pure and easily testable:

```typescript
const testData = success({ id: 1, name: 'Test' });
const result = map((user) => user.name)(testData);
expect(result).toEqual(success('Test'));
```
