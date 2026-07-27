# Async Data Modeling with ADT

This implementation provides a production-ready Algebraic Data Type (ADT) for modeling asynchronous data in Redux applications with TypeScript.

## Overview

The `RemoteData` ADT represents four possible states of asynchronous data:

- **NotAsked**: Data has not been requested yet
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Core Files

### `src/redux/async-data-adt.ts`
Core ADT implementation with:
- Type definitions
- Constructors (notAsked, loading, failure, success)
- Combinators (fold, map, mapError, chain)
- Predicates (isNotAsked, isLoading, isFailure, isSuccess)
- Utilities (getOrElse, getErrorOrElse)

### `src/redux/async-data-reducer.ts`
Redux integration:
- Generic reducer factory
- Action creators
- Type-safe action handling

### `src/redux/async-data-middleware.ts`
Async middleware:
- Thunk action support
- Error transformation
- Success/failure callbacks

### `src/components/AsyncDataComponent.tsx`
React components:
- AsyncDataComponent for rendering different states
- useAsyncData hook for accessing state properties

## Usage Examples

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const userData = success({ id: 1, name: 'John' });

const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error}`,
  (user) => `Hello, ${user.name}`
)(userData);
```

### With React

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  remoteData={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error.message} />}
  onSuccess={(user) => <UserProfile user={user} />}
/>
```

### With Redux

```typescript
const userReducer = createAsyncDataReducer<ApiError, User>(notAsked());
const userActions = createAsyncDataActions<ApiError, User>();

// In your component
dispatch(userActions.request());
// After API call
dispatch(userActions.success(userData));
// Or on error
dispatch(userActions.failure(error));
```

## Benefits

1. **Type Safety**: Full TypeScript support with exhaustive pattern matching
2. **Composability**: Functional combinators (map, chain, fold)
3. **Predictability**: Explicit state representation
4. **Reusability**: Generic implementation works with any data type
5. **Testing**: Pure functions are easy to test

## Error Handling

The ADT handles errors gracefully:
- Errors are typed and propagated through the chain
- mapError allows error transformation
- fold provides exhaustive handling of all states

## Testing

Run tests with:
```bash
npm test
```

All combinators and predicates are thoroughly tested in `tests/async-data-adt.test.ts`.
