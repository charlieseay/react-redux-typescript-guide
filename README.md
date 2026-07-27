# Async Data Modeling with ADT (Algebraic Data Types)

This implementation provides a production-ready solution for modeling async data in Redux using TypeScript Algebraic Data Types.

## Overview

The `RemoteData` ADT represents the four possible states of an async operation:

- **NotAsked**: Initial state, data hasn't been requested yet
- **Loading**: Request is in progress
- **Failure**: Request failed with an error
- **Success**: Request succeeded with data

## Files

### Core ADT
- `src/redux/async-data-adt.ts` - Core ADT definitions and utilities

### Redux Integration
- `src/redux/async-data-reducer.ts` - Generic reducer factory and action creators
- `src/redux/async-data-thunk.ts` - Thunk middleware integration
- `src/redux/store.ts` - Redux store configuration
- `src/redux/selectors.ts` - Reusable selectors

### Components
- `src/components/UserList.tsx` - Example component using the ADT
- `src/components/PostList.tsx` - Another example component

## Usage

### Basic Pattern Matching

```typescript
const result = fold(
  () => <NotAskedUI />,
  () => <LoadingUI />,
  (error) => <ErrorUI error={error} />,
  (data) => <SuccessUI data={data} />
)(remoteData);
```

### Creating Async Thunks

```typescript
const fetchUsersThunk = createAsyncThunk<User[]>(() =>
  fetch('/api/users').then(res => res.json())
);
```

### Selectors

```typescript
const users = useSelector(selectUsersData);
const loading = useSelector(selectUsersLoading);
const error = useSelector(selectUsersError);
```

## Benefits

1. **Type Safety**: Full TypeScript support with exhaustive pattern matching
2. **Composability**: Map, flatMap, and fold operations
3. **Reusability**: Generic reducer and thunk factories
4. **Clarity**: Explicit state representation eliminates null/undefined issues
5. **Maintainability**: Clear separation of concerns

## Error Handling

All async operations include proper error handling:
- Network errors are caught and converted to Error objects
- Type-safe error propagation through the ADT
- Selectors provide safe access to error information
