# Async Data ADT (Algebraic Data Type)

This guide demonstrates how to model async data using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The `RemoteData` ADT provides a type-safe way to represent the state of asynchronous operations with four possible states:

- **NotAsked**: The request hasn't been initiated yet
- **Loading**: The request is in progress
- **Failure**: The request failed with an error
- **Success**: The request succeeded with data

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness Checking**: TypeScript ensures all cases are handled
3. **Composability**: Easy to combine and transform async operations
4. **Clarity**: Explicit about what states are possible

## Core Types

```typescript
export type RemoteData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: A };
```

## Usage Examples

### Creating RemoteData instances

```typescript
import { notAsked, loading, failure, success } from './redux/async-data-adt';

const initial = notAsked<ApiError, User>();
const inProgress = loading<ApiError, User>();
const error = failure<ApiError, User>({ code: 'ERROR', message: 'Failed' });
const result = success<ApiError, User>({ id: 1, name: 'John' });
```

### Pattern Matching with fold

```typescript
import { fold } from './redux/async-data-adt';

const message = fold(
  () => 'Not started',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `Hello, ${user.name}`
)(remoteData);
```

### Transforming Data with map

```typescript
import { map } from './redux/async-data-adt';

const userNames = map((user) => user.name)(remoteData);
```

### Chaining Operations with chain

```typescript
import { chain } from './redux/async-data-adt';

const userWithPosts = chain((user) => fetchUserPosts(user))(remoteData);
```

### Type Guards

```typescript
import { isLoading, isSuccess, isFailure } from './redux/async-data-adt';

if (isLoading(remoteData)) {
  // Handle loading state
}

if (isSuccess(remoteData)) {
  // remoteData.data is typed as A
  console.log(remoteData.data);
}

if (isFailure(remoteData)) {
  // remoteData.error is typed as E
  console.log(remoteData.error);
}
```

## Redux Integration

### Reducer

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';

const postsReducer = createAsyncDataReducer<ApiError, Post[]>();
```

### Thunks

```typescript
import { createAsyncDataThunk } from './redux/async-data-thunks';

const fetchPosts = createAsyncDataThunk<ApiError, Post[]>(
  () => fetch('/api/posts').then(r => r.json()),
  (error) => ({ code: 'FETCH_ERROR', message: String(error) })
);
```

### Selectors

```typescript
import {
  selectAsyncData,
  selectAsyncDataIsLoading,
  selectAsyncDataError,
} from './redux/async-data-selectors';

const posts = selectAsyncData(state.posts);
const isLoading = selectAsyncDataIsLoading(state.posts);
const error = selectAsyncDataError(state.posts);
```

## React Component Integration

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={posts}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error.message} />}
  onSuccess={(posts) => <PostList posts={posts} />}
/>
```

## File Structure

```
src/
├── redux/
│   ├── async-data-adt.ts           # Core ADT definitions
│   ├── async-data-reducer.ts       # Redux reducer factory
│   ├── async-data-selectors.ts     # Redux selectors
│   └── async-data-thunks.ts        # Redux thunk factory
├── components/
│   └── AsyncDataComponent.tsx       # React component for rendering
└── examples/
    ├── user-async-data.ts          # User data example
    └── async-data-integration.ts   # Full integration example
```

## Best Practices

1. **Always use type parameters**: `RemoteData<E, A>` where E is error type and A is success type
2. **Use fold for exhaustive pattern matching**: Ensures all cases are handled
3. **Leverage type guards**: Use `isLoading`, `isSuccess`, etc. for runtime checks
4. **Compose operations**: Use `map` and `chain` to build complex async flows
5. **Handle errors explicitly**: Never lose error information

## References

- [Elm RemoteData](https://package.elm-lang.org/packages/krisajenkins/remotedata/latest/)
- [Haskell Data.Either](https://hackage.haskell.org/package/base/docs/Data-Either.html)
- [Fantasy Land Specification](https://github.com/fantasyland/fantasy-land)
