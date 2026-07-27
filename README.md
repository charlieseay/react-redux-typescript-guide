# Async Data Modeling with ADT

This section demonstrates how to model asynchronous data using Algebraic Data Types (ADT) in a Redux + TypeScript application.

## Overview

The `RemoteData` ADT provides a type-safe way to represent the different states of asynchronous operations:

- **NotAsked**: Data hasn't been requested yet
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Files

- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer for managing async data state
- `src/redux/async-data-selectors.ts` - Selectors for accessing async data
- `src/redux/async-data-thunks.ts` - Redux thunks for async operations
- `src/components/AsyncDataComponent.tsx` - React component for rendering async data
- `src/examples/user-example.ts` - Example usage with User data
- `tests/async-data-adt.test.ts` - Comprehensive tests

## Usage

### Basic Pattern Matching

```typescript
import { fold, success } from './redux/async-data-adt';

const data = success({ id: 1, name: 'John' });

const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error}`,
  (user) => `Hello, ${user.name}!`
)(data);
```

### Using Type Guards

```typescript
import { isSuccess, isLoading } from './redux/async-data-adt';

if (isSuccess(remoteData)) {
  console.log(remoteData.data);
} else if (isLoading(remoteData)) {
  console.log('Still loading...');
}
```

### Transforming Data

```typescript
import { map } from './redux/async-data-adt';

const userNames = map((user) => user.name)(remoteData);
```

### In React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  remoteData={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <Error message={error.message} />}
  onSuccess={(user) => <UserProfile user={user} />}
/>
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness Checking**: TypeScript ensures all cases are handled
3. **Composability**: Easy to chain operations with map and flatMap
4. **Clarity**: Explicit about async operation states
5. **Testability**: Pure functions are easy to test

## Testing

Run tests with:

```bash
npm test -- tests/async-data-adt.test.ts
```
