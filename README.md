# Async Data ADT (Algebraic Data Type)

This implementation provides a type-safe way to model asynchronous data in Redux using Algebraic Data Types (ADT).

## Overview

The `AsyncData` ADT represents four possible states of asynchronous data:

- **NotAsked**: Data has not been requested yet
- **Loading**: Data is currently being fetched
- **Success**: Data has been successfully fetched
- **Failure**: An error occurred while fetching data

## Files

- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities
- `src/redux/async-data-reducer.ts` - Redux reducer for async data
- `src/redux/async-data-actions.ts` - Redux actions and thunks
- `src/components/AsyncDataComponent.tsx` - React component for rendering async data
- `src/examples/` - Usage examples
- `tests/` - Unit tests

## Usage

### Basic Pattern Matching

```typescript
import { fold, success } from './redux/async-data-adt';

const asyncData = success({ id: 1, name: 'John' });

const result = fold(
  () => 'Not asked',
  () => 'Loading',
  (data) => `Success: ${data.name}`,
  (error) => `Error: ${error}`
)(asyncData);
```

### Type Guards

```typescript
import { isSuccess, isLoading, getData } from './redux/async-data-adt';

if (isSuccess(asyncData)) {
  const data = asyncData.data;
}
```

### React Component

```typescript
import { AsyncDataComponent } from './components/AsyncDataComponent';

<AsyncDataComponent
  asyncData={asyncData}
  onLoading={() => <Spinner />}
  onSuccess={(data) => <UserProfile user={data} />}
  onFailure={(error) => <ErrorMessage error={error} />}
/>
```

### Redux Integration

```typescript
import { fetchAsyncData } from './redux/async-data-actions';

dispatch(
  fetchAsyncData<User, string>(
    () => fetch('/api/users/1').then(r => r.json()),
    (error) => error instanceof Error ? error.message : 'Unknown error'
  )
);
```

## Benefits

- **Type Safety**: Compile-time guarantees about data states
- **Exhaustiveness Checking**: TypeScript ensures all cases are handled
- **Composability**: Map, chain, and transform async data
- **Predictability**: Clear state transitions
- **Error Handling**: Explicit error representation

## Testing

Run tests with:

```bash
npm test
```
