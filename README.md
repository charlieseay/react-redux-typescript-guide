# Async Data ADT (Algebraic Data Type)

This is a production-ready implementation of modeling async data states using Algebraic Data Types (ADT) in TypeScript with Redux.

## Overview

The `AsyncData` ADT provides a type-safe way to model asynchronous operations with four distinct states:

- **NotAsked**: The request hasn't been initiated yet
- **Loading**: The request is in progress
- **Success**: The request completed successfully with data
- **Failure**: The request failed with an error

## Files

### Core Files

- **`src/redux/async-data-adt.ts`**: Core ADT definition with constructors, type guards, and utility functions
- **`src/redux/async-data-reducer.ts`**: Redux reducer factory and action creators
- **`src/redux/async-data-selectors.ts`**: Selector factories for accessing state
- **`src/redux/async-data-thunk.ts`**: Thunk creators for async operations

### Component Files

- **`src/components/AsyncDataComponent.tsx`**: React component for rendering async states
- **`src/examples/user-example.ts`**: Example implementation with User data
- **`src/examples/user-component.tsx`**: Example React component using AsyncData

### Tests

- **`tests/async-data-adt.test.ts`**: Comprehensive test suite

## Usage

### Basic Setup

```typescript
import { AsyncData, success, failure, loading } from './redux/async-data-adt';
import { createAsyncDataReducer } from './redux/async-data-reducer';

// Define your data types
interface User {
  id: number;
  name: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create reducer
const userReducer = createAsyncDataReducer<User, ApiError>();
```

### Using with Redux

```typescript
import { createAsyncThunk } from './redux/async-data-thunk';

const fetchUser = (userId: number) =>
  createAsyncThunk<User, ApiError>(
    () => fetch(`/api/users/${userId}`).then(r => r.json()),
    (error) => ({
      code: 'FETCH_ERROR',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  );
```

### Using in React Components

```typescript
import { AsyncDataComponent, useAsyncData } from './components/AsyncDataComponent';

const MyComponent = ({ userData }) => {
  const { isLoading, data, error } = useAsyncData(userData);

  return (
    <AsyncDataComponent
      data={userData}
      onLoading={() => <div>Loading...</div>}
      onSuccess={(user) => <div>{user.name}</div>}
      onFailure={(error) => <div>Error: {error.message}</div>}
    />
  );
};
```

### Utility Functions

#### Fold (Pattern Matching)

```typescript
const result = fold(
  () => 'not asked',
  () => 'loading',
  (data) => `success: ${data}`,
  (error) => `error: ${error}`
)(asyncData);
```

#### Map

```typescript
const mapped = map((user) => user.name)(userAsyncData);
```

#### FlatMap

```typescript
const flatMapped = flatMap((user) =>
  user.id > 0 ? success(user) : failure('Invalid user')
)(userAsyncData);
```

#### GetOrElse

```typescript
const user = getOrElse(defaultUser)(userAsyncData);
```

#### ToNullable

```typescript
const user = toNullable(userAsyncData); // User | null
```

## Type Safety

The ADT provides full type safety:

```typescript
const state = success({ id: 1, name: 'John' });

if (isSuccess(state)) {
  // TypeScript knows state.data is defined here
  console.log(state.data.name);
}
```

## Error Handling

Custom error types are fully supported:

```typescript
type ApiError = { code: string; message: string };
const errorState: AsyncData<User, ApiError> = failure({
  code: 'NOT_FOUND',
  message: 'User not found'
});
```

## Testing

Run tests with:

```bash
npm test
```

## Benefits

1. **Type Safety**: Impossible states are unrepresentable
2. **Exhaustiveness**: TypeScript ensures all cases are handled
3. **Composability**: Utility functions enable functional composition
4. **Clarity**: State transitions are explicit and trackable
5. **Reusability**: Works with any data type and error type
