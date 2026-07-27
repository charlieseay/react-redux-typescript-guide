# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 About This Guide

This guide provides type-safe patterns and best practices for building React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing one, you'll find practical examples and solutions to common challenges.

### Why Use This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide helps you:

- Write type-safe Redux code with minimal boilerplate
- Leverage TypeScript's type inference for better DX
- Follow modern best practices and patterns
- Avoid common pitfalls and anti-patterns

**[Read more about the motivation →](docs/motivation.md)**

## 🚀 Getting Started

New to this guide? Start here:

1. **[Motivation](docs/motivation.md)** - Understand why this guide exists and what problems it solves
2. **[How to Use This Guide](docs/how-to-use.md)** - Learn how to navigate and get the most out of this resource
3. **[Installation & Setup](#installation--setup)** - Set up your development environment

## 📚 Table of Contents

- [Installation & Setup](#installation--setup)
- [React Patterns](#react-patterns)
  - [Function Components](#function-components)
  - [Hooks](#hooks)
  - [Class Components](#class-components)
  - [Event Handlers](#event-handlers)
- [Redux Patterns](#redux-patterns)
  - [Actions](#actions)
  - [Reducers](#reducers)
  - [Store](#store)
  - [Redux Toolkit](#redux-toolkit)
- [Integration](#integration)
  - [Connected Components](#connected-components)
  - [Hooks API](#hooks-api)
- [Advanced Topics](#advanced-topics)
- [Recipes](#recipes)
- [Contributing](#contributing)

## Installation & Setup

### Prerequisites

- Node.js 14+
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Create a New Project

```bash
# Using Create React App with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux
npm install --save-dev @types/react-redux
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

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

## React Patterns

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
  onClick: () => void;
}

// Using React.FC
const Component: React.FC<Props> = ({ name, age = 0, onClick }) => {
  return (
    <div onClick={onClick}>
      {name} is {age} years old
    </div>
  );
};

// Or without React.FC (recommended)
const ComponentAlt = ({ name, age = 0, onClick }: Props) => {
  return (
    <div onClick={onClick}>
      {name} is {age} years old
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useEffect, useCallback } from 'react';

const HooksExample = () => {
  // Type inference works automatically
  const [count, setCount] = useState(0);
  
  // Explicit typing when needed
  const [user, setUser] = useState<{ name: string } | null>(null);
  
  // useEffect
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  // useCallback
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);
  
  return <button onClick={increment}>Count: {count}</button>;
};
```

## Redux Patterns

### Redux Toolkit (Recommended)

```typescript
import { createSlice, PayloadAction, configureStore } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;

// Store setup
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

## Integration

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Create typed versions of hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Connected Component

```typescript
import React from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { increment, decrement } from './counterSlice';

const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};

export default Counter;
```

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

- How to submit issues
- How to propose new patterns
- Code style and conventions
- Pull request process

## Resources

- **[Motivation](docs/motivation.md)** - Why this guide exists
- **[How to Use](docs/how-to-use.md)** - Guide navigation and learning paths
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!
