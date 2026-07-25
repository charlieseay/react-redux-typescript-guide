# Async Data ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling asynchronous data states in React-Redux applications using TypeScript.

## Overview

The `RemoteData` ADT models four distinct states of asynchronous operations:

- **NotAsked**: Initial state, data hasn't been requested
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Key Features

### 1. Type-Safe State Management
- Exhaustive pattern matching with TypeScript's type system
- Impossible states are unrepresentable
- Compile-time guarantees for handling all cases

### 2. Functional Composition
- `map`: Transform success values
- `flatMap`: Chain async operations
- `fold`: Pattern matching over all states

### 3. Utility Functions
- Predicates: `isLoading`, `isSuccess`, `isFailure`, `isNotAsked`
- Accessors: `getOrElse`, `getError`
- Selectors for Redux integration

### 4. Redux Integration
- Reducer factory for async data
- Action creators
- Selector factory
- Middleware support

### 5. React Components
- `AsyncDataComponent`: Render based on async state
- Type-safe prop handling

## Usage Examples

### Basic Usage

```typescript
import { success, failure, fold } from './redux/async-data-adt';

const userState = success({ id: 1, name: 'John' });

const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error}`,
  (user) => `Hello, ${user.name}`
)(userState);
```

### With Redux

```typescript
import { createAsyncDataReducer, asyncDataSuccess } from './redux/async-data-reducer';

const userReducer = createAsyncDataReducer<ApiError, User>();

const action = asyncDataSuccess({ id: 1, name: 'John' });
const newState = userReducer(undefined, action);
```

### With React Components

```typescript
<AsyncDataComponent
  remoteData={userRemoteData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error.message} />}
  onSuccess={(user) => <UserProfile user={user} />}
/>
```

## File Structure

- `src/redux/async-data-adt.ts` - Core ADT implementation
- `src/redux/async-data-reducer.ts` - Redux reducer and actions
- `src/redux/async-data-selectors.ts` - Redux selectors
- `src/redux/async-data-middleware.ts` - Redux middleware for async operations
- `src/components/AsyncDataComponent.tsx` - React component for rendering
- `src/examples/` - Usage examples
- `tests/` - Test suite

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Easy to chain and transform async operations
4. **Testability**: Pure functions are easy to test
5. **Maintainability**: Clear, declarative code
6. **Performance**: No unnecessary re-renders with proper selectors

## Testing

Run the test suite:

```bash
npm test
```

All tests are included in `tests/async-data-adt.test.ts`
