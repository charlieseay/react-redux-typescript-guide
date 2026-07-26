# Async Data Modeling with ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling asynchronous data in React-Redux applications using TypeScript.

## Overview

The `RemoteData` ADT represents four possible states of async operations:

- **NotAsked**: Initial state, no request has been made
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Key Features

### Type Safety
- Full TypeScript support with exhaustive pattern matching
- Compile-time guarantees for handling all states
- Generic error and data types

### Composable Operations
- `map`: Transform success values
- `flatMap`: Chain async operations
- `fold`: Pattern match on all states

### Utility Functions
- Type guards: `isNotAsked`, `isLoading`, `isFailure`, `isSuccess`
- `getOrElse`: Extract data with default fallback

## Usage Example

```typescript
import * as RD from './redux/async-data-adt';

// Create states
const notAskedState = RD.notAsked<Error, User>();
const loadingState = RD.loading<Error, User>();
const failureState = RD.failure<Error, User>(new Error('Failed'));
const successState = RD.success<Error, User>(userData);

// Pattern matching
const result = RD.fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error.message}`,
  (user) => `User: ${user.name}`
)(remoteData);

// Transforming data
const doubled = RD.map((x: number) => x * 2)(RD.success(21));

// Chaining operations
const chained = RD.flatMap(
  (user) => RD.success(user.id)
)(userRemoteData);
```

## Redux Integration

The implementation includes:

- **Actions**: Typed action creators for request/success/failure
- **Reducer**: Handles state transitions using RemoteData
- **Selectors**: Type-safe selectors for accessing state
- **Sagas**: Redux-saga middleware for async operations

## Components

### UserProfile
Displays a single user with loading and error states.

### UserList
Displays a list of users with retry functionality.

## Testing

Comprehensive test suite included covering:
- Constructor functions
- Pattern matching (fold)
- Transformations (map, flatMap)
- Type guards
- Utility functions

Run tests with:
```bash
npm test
```

## Benefits

1. **Eliminates Null/Undefined**: No more checking for null or undefined
2. **Explicit State Management**: All states are explicit and type-safe
3. **Compiler Assistance**: TypeScript ensures all cases are handled
4. **Composability**: Easy to combine and transform async operations
5. **Testability**: Pure functions are easy to test
