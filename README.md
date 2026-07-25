# Async Data Modeling with ADT

This implementation provides a production-ready solution for modeling async data in Redux using Algebraic Data Types (ADT).

## Overview

The `RemoteData` ADT represents the four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation completed successfully with data

## Key Features

### Type Safety
- Full TypeScript support with exhaustive pattern matching
- Compile-time guarantees that all states are handled
- Generic error and data types for flexibility

### Composable Operations
- `map`: Transform success values
- `flatMap`: Chain async operations
- `fold`: Pattern match on all states
- `getOrElse`: Extract data with a default fallback

### Utility Functions
- `isNotAsked`, `isLoading`, `isFailure`, `isSuccess`: State predicates
- Constructor functions: `notAsked()`, `loading()`, `failure()`, `success()`

## Usage Example

```typescript
import { RemoteData, fold, map } from './redux/async-data-adt';

const userData: RemoteData<Error, User> = success({ id: '1', name: 'John' });

// Pattern matching
const message = fold(
  () => 'Not asked',
  () => 'Loading...',
  (error) => `Error: ${error.message}`,
  (user) => `Hello, ${user.name}`
)(userData);

// Transforming data
const userNames = map((user) => user.name)(userData);
```

## File Structure

- `src/redux/async-data-adt.ts`: Core ADT implementation
- `src/redux/user/types.ts`: User domain types
- `src/redux/user/actions.ts`: Redux action creators
- `src/redux/user/reducer.ts`: Redux reducer
- `src/redux/user/selectors.ts`: Redux selectors
- `src/redux/user/sagas.ts`: Redux-saga side effects
- `src/redux/store.ts`: Redux store configuration
- `src/components/UserProfile.tsx`: Example component
- `src/components/UserList.tsx`: Example component

## Benefits

1. **Eliminates Null/Undefined**: No more checking for null or undefined
2. **Explicit State Management**: All async states are explicit and type-safe
3. **Better Error Handling**: Errors are first-class citizens
4. **Composable**: Easy to combine and transform async operations
5. **Testable**: Pure functions make testing straightforward
