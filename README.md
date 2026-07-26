# Async Data Modeling with ADT (Algebraic Data Type)

This implementation provides a production-ready solution for modeling asynchronous data in Redux using TypeScript and Algebraic Data Types.

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: Data has not been requested yet
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utility functions

### Redux Integration
- `src/redux/async-data-reducer.ts` - Reducer factory for async data
- `src/redux/async-data-thunk.ts` - Thunk factory for async operations

### React Components
- `src/components/AsyncDataView.tsx` - Reusable component for rendering async data

### Examples
- `src/examples/user-example.ts` - Pure TypeScript examples
- `src/examples/component-example.tsx` - React component examples

## Usage

### Basic Pattern Matching

```typescript
const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (error) => `Error: ${error}`,
  (data) => `Success: ${data}`,
  remoteData
);
```

### Type Guards

```typescript
if (isSuccess(remoteData)) {
  console.log(remoteData.data);
}
```

### React Component

```typescript
<AsyncDataView
  remoteData={userData}
  onLoading={() => <Spinner />}
  onFailure={(error) => <ErrorMessage error={error} />}
  onSuccess={(user) => <UserCard user={user} />}
/>
```

## Benefits

1. **Type Safety**: Exhaustive pattern matching ensures all cases are handled
2. **Composability**: Map, flatMap, and other functional operations
3. **Clarity**: Explicit representation of async states
4. **Reusability**: Generic reducer and thunk factories
5. **Error Handling**: Proper error propagation and handling
