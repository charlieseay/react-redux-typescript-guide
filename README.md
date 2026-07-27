# React & Redux in TypeScript - Complete Guide

> A comprehensive guide to using React and Redux with TypeScript, featuring best practices, patterns, and real-world examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [React TypeScript](#react-typescript)
- [Redux TypeScript](#redux-typescript)
- [Advanced Patterns](#advanced-patterns)
- [Examples](#examples)
- [Contributing](#contributing)

## 🎯 Motivation

**Why use TypeScript with React and Redux?**

This guide helps you leverage TypeScript's type system to build more reliable React and Redux applications. You'll learn how to:

- ✅ Catch bugs at compile-time instead of runtime
- 🔄 Refactor with confidence using type-safe code
- 📖 Write self-documenting code with explicit types
- 🚀 Improve developer experience with better IDE support
- 🧪 Reduce the need for certain types of tests

**Who is this guide for?**

- React developers wanting to add TypeScript to their projects
- TypeScript developers learning React and Redux
- Teams establishing consistent patterns for their codebase
- Anyone building scalable, maintainable React applications

[📖 Read more about the motivation →](./docs/motivation.md)

## 📖 How to Use This Guide

This guide is organized to support different learning styles and experience levels:

### Learning Paths

**🆕 New to TypeScript?** Start with TypeScript basics, then progress through React and Redux patterns.

**⚛️ Know React/Redux?** Jump to the TypeScript-specific sections and learn how to type your existing patterns.

**🔍 Need a quick reference?** Use the table of contents to find specific patterns and examples.

### Code Conventions

- ✅ **Recommended patterns** - Best practices to follow
- ❌ **Anti-patterns** - Common mistakes to avoid
- 💡 **Pro tips** - Advanced techniques and optimizations
- ⚠️ **Warnings** - Important gotchas and pitfalls

[📖 Read the complete guide on how to use this resource →](./docs/how-to-use.md)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- Basic knowledge of React and Redux
- Familiarity with ES6+ JavaScript

### Quick Start

```bash
# Create a new React TypeScript project
npx create-react-app my-app --template typescript

# Install Redux Toolkit and React-Redux
cd my-app
npm install @reduxjs/toolkit react-redux

# Start developing!
npm start
```

### Project Setup

For existing projects, install TypeScript and type definitions:

```bash
npm install --save-dev typescript @types/react @types/react-dom
npm install --save-dev @types/react-redux
```

Create a `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

## ⚛️ React TypeScript

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
  onUpdate: (name: string) => void;
}

const UserProfile: React.FC<Props> = ({ name, age, onUpdate }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
      <button onClick={() => onUpdate(name)}>Update</button>
    </div>
  );
};

export default UserProfile;
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

const useUser = (userId: number) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading };
};
```

## 🔄 Redux TypeScript

### Using Redux Toolkit (Recommended)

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

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Using in Components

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

## 🎓 Advanced Patterns

- Generic Components
- Higher-Order Components (HOCs)
- Render Props
- Context API with TypeScript
- Async Actions and Thunks
- Selectors with Reselect
- Testing Strategies

## 💼 Examples

Check out complete working examples:

- Todo App with Redux Toolkit
- User Management Dashboard
- E-commerce Shopping Cart
- Real-time Chat Application

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) to get started.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their invaluable resources and support.

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have questions?** Open an issue or join our community discussions.

**Want to stay updated?** Watch this repository for the latest updates and improvements.