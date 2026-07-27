# Async Data ADT (Algebraic Data Type)

This module provides a production-ready implementation for modeling asynchronous data states using Algebraic Data Types in TypeScript with Redux.

## Overview

The `AsyncData` ADT represents four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Files

### Core Files

- `src/redux/async-data-adt.ts` - Core ADT definition and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer and actions
- `src/redux/async-data-thunk.ts` - Redux thunk for async operations
- `src/redux/async-data-selectors.ts` - Selector functions
- `src/components/AsyncDataComponent.tsx` - React component for rendering async states

### Examples

- `src/examples/user-example.ts` - User data fetching example
- `src/examples/AsyncDataComponentExample.tsx` - React component usage example

## Usage

### Basic Usage

```typescript
import { AsyncData, asyncData, isSuccess } from './redux/async-data-adt';

// Create async data states
const notAsked = asyncData.notAsked<User>();
const loading = asyncData.loading<User>();
const success = asyncData.success<User>({ id: 1, name: 'John' });
const failure = asyncData.failure<User>('Error message');

// Type guards
if (isSuccess(data)) {
  console.log(data.data);
}
```

### With Redux

```typescript
import { createAsyncDataReducer } from './redux/async-data-reducer';

const userReducer = createAsyncDataReducer<User, UserError>();
```

### With React Components

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  data={userData}
  onLoading={() => <Spinner />}
  onSuccess={(user) => <UserCard user={user} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

## Benefits

- **Type Safety**: Full TypeScript support with discriminated unions
- **Exhaustiveness Checking**: Compiler ensures all cases are handled
- **Composability**: Functional utilities for mapping and chaining
- **Redux Integration**: Ready-to-use reducers and thunks
- **React Integration**: Component for rendering async states
- **Error Handling**: Proper error type support throughout
