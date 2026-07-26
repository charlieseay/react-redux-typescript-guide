# Async Data ADT (Algebraic Data Type)

This section demonstrates how to model async data states using Algebraic Data Types (ADT) in TypeScript with Redux.

## Overview

The `AsyncData` ADT provides a type-safe way to represent the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definition with type guards and utility functions
- `src/redux/async-data-reducer.ts` - Redux reducer factory for AsyncData
- `src/redux/async-data-thunk.ts` - Redux thunk utilities for async operations

### Components
- `src/components/AsyncDataComponent.tsx` - React component for rendering AsyncData states

### Examples
- `src/examples/user-example.ts` - Example reducer, actions, and thunks
- `src/examples/user-example.tsx` - Example React component using AsyncData

### Tests
- `tests/async-data-adt.test.ts` - Comprehensive test suite

## Usage

### Basic Usage

```typescript
import { AsyncData } from './redux/async-data-adt';

// Create states
const notAsked = AsyncData.notAsked<User>();
const loading = AsyncData.loading<User>();
const success = AsyncData.success({ id: 1, name: 'John' });
const failure = AsyncData.failure('Network error');
```

### Type Guards

```typescript
import { isSuccess, isLoading, isFailure } from './redux/async-data-adt';

if (isSuccess(userData)) {
  console.log(userData.data);
}
```

### Folding

```typescript
import { fold } from './redux/async-data-adt';

const result = fold(
  () => 'Not asked',
  () => 'Loading...',
  (data) => `Success: ${data.name}`,
  (error) => `Error: ${error}`
)(userData);
```

### Mapping

```typescript
import { map } from './redux/async-data-adt';

const mappedData = map((user) => user.name)(userData);
```

### React Component

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserProfile user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

## Benefits

1. **Type Safety**: Compiler ensures all states are handled
2. **Exhaustiveness Checking**: TypeScript warns if you forget to handle a state
3. **Immutability**: States are immutable by design
4. **Composability**: Utility functions like `map` and `flatMap` enable functional composition
5. **Clarity**: Explicit state representation makes code intent clear

## Error Handling

The ADT supports custom error types:

```typescript
interface ApiError {
  code: string;
  message: string;
}

type UserData = AsyncData<User, ApiError>;
```

## Testing

Run tests with:

```bash
npm test
```
