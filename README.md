# AsyncData ADT - Modeling Async Data with Algebraic Data Types

This implementation provides a production-ready solution for modeling asynchronous data states in Redux applications using Algebraic Data Types (ADT).

## Overview

The `AsyncData` type represents four possible states of an asynchronous operation:

- **NotAsked**: The operation hasn't been initiated yet
- **Loading**: The operation is in progress
- **Success**: The operation completed successfully with data
- **Failure**: The operation failed with an error

## Features

✅ **Type-safe**: Full TypeScript support with proper type inference  
✅ **Composable**: Functional utilities for transforming async data  
✅ **Pattern matching**: `fold` function for exhaustive state handling  
✅ **Redux integration**: Reducers, selectors, and middleware  
✅ **React hooks**: Custom hooks for easy component integration  
✅ **Well-tested**: Comprehensive test suite included  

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

### Pattern Matching with fold

```typescript
const message = AsyncData.fold(
  () => 'Not started',
  () => 'Loading...',
  (user) => `Hello, ${user.name}!`,
  (error) => `Error: ${error}`
)(userData);
```

### Transformations

```typescript
// Map over success values
const userNames = AsyncData.map((user) => user.name)(userData);

// Chain operations
const result = AsyncData.chain(
  (user) => AsyncData.success(user.id)
)(userData);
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

### Custom Hook

```typescript
const { data, request, success, failure, reset } = useAsyncData(
  (state) => state.user.data,
  {
    onSuccess: (user) => console.log('User loaded:', user),
    onFailure: (error) => console.error('Failed:', error),
  }
);
```

## File Structure

```
src/
├── redux/
│   ├── async-data-adt.ts           # Core ADT definition
│   ├── async-data-reducer.ts       # Redux reducer
│   └── async-data-selectors.ts     # Selectors
├── components/
│   └── AsyncDataComponent.tsx      # React component
├── hooks/
│   └── useAsyncData.ts             # Custom hook
└── middleware/
    └── async-data-middleware.ts    # Redux middleware
```

## Benefits

1. **Eliminates null/undefined checks**: States are explicit and exhaustive
2. **Prevents invalid state combinations**: Type system ensures consistency
3. **Improves code readability**: Intent is clear from the type
4. **Reduces bugs**: Compiler catches missing cases
5. **Better error handling**: Errors are first-class citizens

## License

MIT
