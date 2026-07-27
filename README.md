# React & Redux in TypeScript - Complete Guide

> A comprehensive guide to using React and Redux with TypeScript, featuring practical examples and best practices for building type-safe applications.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React with TypeScript](#react-with-typescript)
- [Redux with TypeScript](#redux-with-typescript)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. Combining these technologies effectively requires understanding specific patterns and best practices.

**Why use this guide?**

- ✅ **Type Safety**: Catch errors at compile-time instead of runtime
- ✅ **Better Developer Experience**: Enhanced IDE support with autocomplete and refactoring
- ✅ **Reduced Boilerplate**: TypeScript patterns that minimize Redux boilerplate
- ✅ **Production-Ready**: Battle-tested patterns used in real applications
- ✅ **Up-to-Date**: Maintained with current best practices and library versions

**Who is this for?**

- Developers adding TypeScript to React/Redux projects
- TypeScript developers learning React and Redux
- Teams migrating JavaScript codebases to TypeScript
- Anyone seeking to improve their understanding of these technologies

[📚 Read more about the motivation →](docs/motivation.md)

## 📘 How to Use This Guide

This guide is organized to help you find information quickly, whether you're a beginner or experienced developer.

### For Beginners

1. Start with the [Installation](#installation) section
2. Follow the examples in order
3. Experiment with the code samples
4. Build incrementally from simple to complex patterns

### For Experienced Developers

1. Jump to specific sections using the table of contents
2. Reference the [Recipes](#recipes) for common scenarios
3. Explore advanced patterns and optimizations
4. Contribute your own patterns via pull requests

### Guide Structure

- **React with TypeScript**: Component typing, hooks, props, events
- **Redux with TypeScript**: Actions, reducers, store, middleware
- **React-Redux Integration**: Connecting components, typed hooks
- **Advanced Patterns**: Generics, utility types, complex scenarios
- **Recipes**: Cookbook-style solutions for common use cases

[📚 Read the complete guide on how to use this resource →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Setting Up a New Project

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

cd my-app

# Install Redux and React-Redux
npm install redux react-redux

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes these recommended settings:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

## React with TypeScript

### Functional Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const Greeting: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default Greeting;
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default Counter;
```

## Redux with TypeScript

### Actions

```typescript
// Action Types
export const INCREMENT = 'INCREMENT' as const;
export const DECREMENT = 'DECREMENT' as const;

// Action Creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// Action Types Union
type CounterAction = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;

export type { CounterAction };
```

### Reducers

```typescript
import { CounterAction, INCREMENT, DECREMENT } from './actions';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + 1 };
    case DECREMENT:
      return { value: state.value - 1 };
    default:
      return state;
  }
};

export default counterReducer;
```

### Store

```typescript
import { createStore } from 'redux';
import counterReducer from './reducers';

const store = createStore(counterReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
```

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Connected Component

```typescript
import React from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { increment, decrement } from './actions';

const CounterContainer: React.FC = () => {
  const count = useAppSelector((state) => state.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};

export default CounterContainer;
```

## Recipes

Common patterns and solutions:

- [Async Actions with Thunks](docs/recipes/async-actions.md)
- [Form Handling](docs/recipes/forms.md)
- [API Integration](docs/recipes/api-integration.md)
- [Error Handling](docs/recipes/error-handling.md)
- [Testing](docs/recipes/testing.md)

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

- Code of conduct
- Development process
- Submitting pull requests
- Reporting issues

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have questions?** [Open an issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues) or [join our chat](https://gitter.im/react-redux-typescript-guide/Lobby).