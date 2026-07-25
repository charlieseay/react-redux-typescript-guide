# Getting Started with React Redux TypeScript Guide

## Quick Start

This guide is organized into sections covering different aspects of using React, Redux, and TypeScript together.

## How to Use This Guide

### 1. **Start with the Basics**
   - Begin with the "Actions" section to understand type-safe action creation
   - Move to "Reducers" to learn state management patterns
   - Explore "Store" configuration

### 2. **Learn React Integration**
   - Study the "React" section for component patterns
   - Understand hooks integration (useSelector, useDispatch)
   - Learn connected component patterns

### 3. **Explore Advanced Topics**
   - Async operations with thunks
   - Middleware patterns
   - Selector optimization
   - Testing strategies

### 4. **Reference Examples**
   - Each section includes runnable code examples
   - Copy patterns that match your use case
   - Adapt examples to your project structure

## Prerequisites

- Basic knowledge of React
- Familiarity with Redux concepts
- Understanding of TypeScript basics
- Node.js and npm/yarn installed

## Setup Your Project

### Install Dependencies

```bash
npm install react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  }
}
```

## Common Patterns

### Pattern 1: Type-Safe Actions

```typescript
// actions.ts
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';

export const increment = (payload: number) => ({
  type: INCREMENT,
  payload,
});

export const decrement = (payload: number) => ({
  type: DECREMENT,
  payload,
});

export type CounterAction = ReturnType<typeof increment> | ReturnType<typeof decrement>;
```

### Pattern 2: Type-Safe Reducers

```typescript
// reducer.ts
import { CounterAction, INCREMENT, DECREMENT } from './actions';

interface CounterState {
  value: number;
}

const initialState: CounterState = { value: 0 };

export const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + action.payload };
    case DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
};
```

### Pattern 3: Type-Safe Selectors

```typescript
// selectors.ts
import { RootState } from './store';

export const selectCounterValue = (state: RootState): number => state.counter.value;
```

### Pattern 4: React Component Integration

```typescript
// Counter.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './actions';
import { selectCounterValue } from './selectors';

export const Counter: React.FC = () => {
  const dispatch = useDispatch();
  const count = useSelector(selectCounterValue);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment(1))}>+</button>
      <button onClick={() => dispatch(decrement(1))}>-</button>
    </div>
  );
};
```

## Navigation Guide

| Section | Purpose | When to Read |
|---------|---------|---------------|
| Actions | Type-safe action creation | First - foundation |
| Reducers | State management | Second - core logic |
| Store | Redux store setup | Third - configuration |
| React | Component integration | Fourth - UI binding |
| Async | Async operations | Fifth - advanced |
| Testing | Test strategies | Sixth - quality |

## Tips for Success

1. **Enable Strict Mode**: Set `strict: true` in TypeScript for maximum type safety
2. **Use Selectors**: Always use selectors to access state, never access directly
3. **Keep Actions Simple**: Actions should be plain objects with minimal logic
4. **Type Everything**: Don't use `any` - it defeats the purpose of TypeScript
5. **Test Early**: Write tests as you develop to catch issues early

## Common Issues and Solutions

### Issue: "Cannot find module" errors
**Solution**: Ensure `@types` packages are installed for all dependencies

### Issue: Type inference not working
**Solution**: Explicitly type function parameters and return values

### Issue: Redux DevTools not working
**Solution**: Ensure middleware is properly configured in store setup

## Next Steps

1. Read the MOTIVATION.md file to understand the "why"
2. Follow the sections in order
3. Copy examples and adapt to your project
4. Refer back to sections as needed
5. Contribute improvements and examples

## Additional Resources

- [Redux Official Documentation](https://redux.js.org/)
- [React-Redux Hooks API](https://react-redux.js.org/api/hooks)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Style Guide](https://redux.js.org/style-guide/style-guide)

## Contributing

If you find issues or have suggestions for improvements, please open an issue or submit a pull request.
