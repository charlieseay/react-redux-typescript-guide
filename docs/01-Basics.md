# Basics: React, Redux, and TypeScript

## Introduction

This section covers the fundamental concepts you need to understand before diving into advanced patterns.

## TypeScript Fundamentals for Redux

### Types vs Interfaces

```typescript
// Use interfaces for object shapes
interface User {
  id: number;
  name: string;
  email: string;
}

// Use types for unions and complex types
type Action = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'CLEAR_USER' };
```

### Generic Types

```typescript
// Generic function
function createAction<T>(type: string, payload: T) {
  return { type, payload };
}

// Generic interface
interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
```

## Redux Concepts

### State

The single source of truth for your application:

```typescript
interface AppState {
  user: User | null;
  posts: Post[];
  ui: {
    loading: boolean;
    error: string | null;
  };
}
```

### Actions

Describe what happened:

```typescript
type UserAction = 
  | { type: 'USER_LOADED'; payload: User }
  | { type: 'USER_FAILED'; payload: string }
  | { type: 'USER_CLEARED' };
```

### Reducers

Specify how state changes:

```typescript
const userReducer = (
  state: User | null = null,
  action: UserAction
): User | null => {
  switch (action.type) {
    case 'USER_LOADED':
      return action.payload;
    case 'USER_FAILED':
      return null;
    case 'USER_CLEARED':
      return null;
    default:
      return state;
  }
};
```

## React-Redux Integration

### useSelector Hook

```typescript
import { useSelector } from 'react-redux';
import { AppState } from './store';

const MyComponent: React.FC = () => {
  const user = useSelector((state: AppState) => state.user);
  
  return <div>{user?.name}</div>;
};
```

### useDispatch Hook

```typescript
import { useDispatch } from 'react-redux';

const MyComponent: React.FC = () => {
  const dispatch = useDispatch();
  
  const handleClick = () => {
    dispatch({ type: 'USER_CLEARED' });
  };
  
  return <button onClick={handleClick}>Clear User</button>;
};
```

## Best Practices

1. **Always type your state**: Use interfaces to define state shape
2. **Use discriminated unions for actions**: Makes type narrowing easier
3. **Keep reducers pure**: No side effects
4. **Use selectors**: Encapsulate state access logic
5. **Type your components**: Use React.FC for functional components

## Next Steps

→ [Redux Setup](./02-Redux-Setup.md)
