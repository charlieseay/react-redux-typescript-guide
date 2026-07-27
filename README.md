# Async Data Modeling with ADT

This section demonstrates how to model asynchronous data using Algebraic Data Types (ADT) in a React + Redux + TypeScript application.

## Overview

The `RemoteData` ADT provides a type-safe way to represent the state of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Failure**: The operation failed with an error
- **Success**: The operation succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - ADT definition and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Generic reducer and action creators
- `src/redux/async-data-thunk.ts` - Thunk middleware support
- `src/redux/store-example.ts` - Example store configuration

### React Integration
- `src/components/AsyncDataExample.tsx` - Component using fold pattern
- `src/hooks/useAsyncData.ts` - Custom hook for easier usage
- `src/hooks/useAsyncDataExample.tsx` - Example component using hook

## Usage

### Basic Pattern Matching

```typescript
import { fold } from './redux/async-data-adt';

const result = fold(
  () => <p>Not asked</p>,
  () => <p>Loading...</p>,
  (error) => <p>Error: {error.message}</p>,
  (data) => <p>Success: {data}</p>
)(remoteData);
```

### Using the Hook

```typescript
const asyncData = useAsyncData((state) => state.users.data);

if (asyncData.isLoading) return <p>Loading...</p>;
if (asyncData.isFailure) return <p>Error: {asyncData.error?.message}</p>;
if (asyncData.isSuccess) return <div>{/* render data */}</div>;
```

### Creating Async Operations

```typescript
const fetchUsers = createAsyncDataThunk(
  async () => {
    const response = await fetch('/api/users');
    return response.json();
  },
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error',
  }),
  usersActions
);
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Composability**: Map and flatMap functions allow chaining operations
3. **Clarity**: Explicit state representation makes code intent clear
4. **Reusability**: Generic utilities work with any data and error types
5. **Error Handling**: Errors are first-class citizens in the type system

## Error Handling

The ADT approach provides several advantages for error handling:

- Errors are explicitly typed and cannot be ignored
- Pattern matching forces handling of all cases
- Error information is preserved throughout the operation
- Errors can be transformed and propagated safely
