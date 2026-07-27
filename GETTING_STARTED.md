# Getting Started with React + Redux + TypeScript

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript
cd my-app

# Install Redux and related packages
npm install redux react-redux
npm install --save-dev @types/react-redux
```

### Project Structure

```
src/
├── components/          # React components
├── containers/          # Container components
├── redux/
│   ├── actions/        # Action creators
│   ├── reducers/       # Reducers
│   ├── selectors/      # Selectors
│   ├── middleware/     # Custom middleware
│   └── store.ts        # Store configuration
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── App.tsx
└── index.tsx
```

## How to Use This Guide

### 1. Start with the Basics

Begin with the fundamental concepts:
- Redux store setup with TypeScript
- Type-safe actions
- Typed reducers
- Component integration

### 2. Follow the Examples

Each section includes:
- **Problem**: What we're trying to solve
- **Solution**: The recommended approach
- **Code Example**: Complete, runnable code
- **Explanation**: Why this pattern works

### 3. Apply to Your Project

- Copy patterns that match your use case
- Adapt examples to your domain
- Test thoroughly with TypeScript strict mode

### 4. Reference as Needed

- Use the table of contents to find specific topics
- Search for your use case
- Check the troubleshooting section

## Common Patterns

### Pattern 1: Type-Safe Redux Store

```typescript
// types/index.ts
export interface AppState {
  counter: number;
  loading: boolean;
  error: string | null;
}

// redux/store.ts
import { createStore } from 'redux';
import { AppState } from '../types';
import rootReducer from './reducers';

const store = createStore<AppState>(rootReducer);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
```

### Pattern 2: Type-Safe Actions

```typescript
// redux/actions/counterActions.ts
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';

interface IncrementAction {
  type: typeof INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: typeof DECREMENT;
}

export type CounterAction = IncrementAction | DecrementAction;

export const increment = (amount: number): IncrementAction => ({
  type: INCREMENT,
  payload: amount,
});

export const decrement = (): DecrementAction => ({
  type: DECREMENT,
});
```

### Pattern 3: Type-Safe Reducers

```typescript
// redux/reducers/counterReducer.ts
import { CounterAction, INCREMENT, DECREMENT } from '../actions/counterActions';

const initialState = 0;

export const counterReducer = (
  state = initialState,
  action: CounterAction
): number => {
  switch (action.type) {
    case INCREMENT:
      return state + action.payload;
    case DECREMENT:
      return state - 1;
    default:
      return state;
  }
};
```

### Pattern 4: Type-Safe Selectors

```typescript
// redux/selectors/counterSelectors.ts
import { RootState } from '../store';

export const selectCounter = (state: RootState): number => state.counter;
export const selectIsLoading = (state: RootState): boolean => state.loading;
export const selectError = (state: RootState): string | null => state.error;
```

### Pattern 5: Type-Safe Components

```typescript
// components/Counter.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { increment, decrement } from '../redux/actions/counterActions';
import { selectCounter } from '../redux/selectors/counterSelectors';

const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => selectCounter(state));
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment(1))}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
};

export default Counter;
```

## Best Practices

1. **Always use strict mode**: Enable `strict: true` in tsconfig.json
2. **Type your Redux state**: Define clear interfaces for your state shape
3. **Use selectors**: Extract state access logic into reusable selectors
4. **Leverage discriminated unions**: Use action types for better type inference
5. **Test your types**: Use TypeScript compiler to catch errors early
6. **Document complex types**: Add JSDoc comments for clarity
7. **Keep actions simple**: Actions should be plain objects with minimal logic
8. **Use middleware for side effects**: Keep reducers pure

## Troubleshooting

### Issue: "Cannot find module" errors

**Solution**: Ensure all imports have correct paths and file extensions (.ts/.tsx)

### Issue: Type mismatch in dispatch

**Solution**: Properly type your dispatch using AppDispatch from store configuration

### Issue: State not updating

**Solution**: Ensure reducers return new state objects, not mutations

## Next Steps

1. Set up your project structure
2. Configure Redux with TypeScript
3. Create your first type-safe reducer
4. Build components with proper typing
5. Add middleware and async actions
6. Implement testing

## Resources

- [React Documentation](https://react.dev)
- [Redux Documentation](https://redux.js.org)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [React-Redux Hooks API](https://react-redux.js.org/api/hooks)

## Contributing

Found an issue or have a suggestion? Please open an issue or submit a pull request.
