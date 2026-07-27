# Async Data Modeling with ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling async data in Redux using TypeScript and Algebraic Data Types.

## Overview

The `RemoteData` ADT models four possible states of asynchronous operations:

- **NotAsked**: Initial state, data hasn't been requested
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - RemoteData type definition and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Reducer and action creators
- `src/redux/async-data-thunk.ts` - Thunk middleware integration
- `src/redux/store.ts` - Store configuration

### React Components
- `src/components/UserList.tsx` - Example component using RemoteData
- `src/components/PostList.tsx` - Another example component

### Custom Hooks
- `src/hooks/useAsyncData.ts` - Custom hook for easier integration

## Usage

### Basic Setup

```typescript
import { RemoteData, notAsked, loading, failure, success } from './redux/async-data-adt';

type ApiError = { message: string; code: number };
type User = { id: number; name: string; email: string };

type UserRemoteData = RemoteData<ApiError, User[]>;
```

### Pattern Matching

```typescript
const result = fold<ApiError, User[], React.ReactNode>(
  () => <div>Not asked</div>,
  () => <div>Loading...</div>,
  (error) => <div>Error: {error.message}</div>,
  (users) => <UserList users={users} />
)(remoteData);
```

### Using the Custom Hook

```typescript
const { data, isLoading, isSuccess, error, value, refetch } = useAsyncData(
  (state) => state.users.data,
  fetchUsers
);
```

## Benefits

1. **Type Safety**: Compile-time guarantees about async state
2. **Exhaustiveness Checking**: TypeScript ensures all cases are handled
3. **Composability**: Functors, monads, and other operations
4. **Clarity**: Explicit state representation
5. **Error Handling**: Built-in error state management

## API Reference

### Constructors
- `notAsked<E, A>(): RemoteData<E, A>`
- `loading<E, A>(): RemoteData<E, A>`
- `failure<E, A>(error: E): RemoteData<E, A>`
- `success<E, A>(data: A): RemoteData<E, A>`

### Type Guards
- `isNotAsked<E, A>(rd: RemoteData<E, A>): boolean`
- `isLoading<E, A>(rd: RemoteData<E, A>): boolean`
- `isFailure<E, A>(rd: RemoteData<E, A>): boolean`
- `isSuccess<E, A>(rd: RemoteData<E, A>): boolean`

### Operations
- `fold<E, A, B>(...): (rd: RemoteData<E, A>) => B` - Pattern matching
- `map<E, A, B>(f: (a: A) => B): (rd: RemoteData<E, A>) => RemoteData<E, B>`
- `mapError<E, F, A>(f: (e: E) => F): (rd: RemoteData<E, A>) => RemoteData<F, A>`
- `flatMap<E, A, B>(f: (a: A) => RemoteData<E, B>): (rd: RemoteData<E, A>) => RemoteData<E, B>`
- `getOrElse<E, A>(defaultValue: A): (rd: RemoteData<E, A>) => A`
- `toNullable<E, A>(rd: RemoteData<E, A>): A | null`
