# React & Redux in TypeScript - Complete Guide

[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)

> **A comprehensive guide to using React and Redux with TypeScript, featuring practical examples and best practices for building type-safe applications.**

## 📋 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React & TypeScript](#react--typescript)
- [Redux & TypeScript](#redux--typescript)
- [Advanced Patterns](#advanced-patterns)
- [Testing](#testing)
- [Migration Guide](#migration-guide)
- [Contributing](#contributing)

## 🎯 Motivation

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- ✅ **Type-safe patterns** for React and Redux
- ✅ **Production-ready examples** you can use immediately
- ✅ **Best practices** from real-world applications
- ✅ **Progressive learning** from basics to advanced topics
- ✅ **Modern approaches** using latest features and tools

### Who Is This For?

- React developers learning TypeScript
- TypeScript developers learning React/Redux
- Teams migrating JavaScript codebases to TypeScript
- Developers seeking type-safe patterns and best practices

**[Read more about the motivation →](docs/motivation.md)**

## 📖 How to Use This Guide

This guide supports different learning paths:

### Quick Start Paths

**🆕 Complete Beginner**: Start with React & TypeScript Basics → Hooks → Redux Fundamentals

**⚛️ React Dev Learning TS**: TypeScript Basics → Component Typing → Hooks with TypeScript

**📘 TypeScript Dev Learning React**: React Concepts → Component Patterns → Redux Architecture

**🚀 Experienced Developer**: Use as a quick reference for specific patterns

### Code Examples

All examples are:
- ✅ Complete and runnable
- ✅ Fully typed with TypeScript
- ✅ Following current best practices
- ✅ Tested in production applications

**[Read the complete guide on how to use this resource →](docs/how-to-use.md)**

## 🚀 Installation

### Prerequisites

```bash
Node.js >= 14.x
npm >= 6.x or yarn >= 1.22.x
```

### Create New Project

```bash
# Using Create React App
npx create-react-app my-app --template typescript

# Using Vite (recommended)
npm create vite@latest my-app -- --template react-ts
```

### Install Redux Dependencies

```bash
# Redux Toolkit (recommended)
npm install @reduxjs/toolkit react-redux

# Type definitions
npm install --save-dev @types/react-redux
```

## ⚛️ React & TypeScript

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

const UserComponent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchUser().then(data => {
      setUser(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;
  return <div>{user?.name}</div>;
};
```

## 🔄 Redux & TypeScript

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

// Store configuration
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

## 🎓 Advanced Patterns

- Generic Components
- Higher-Order Components (HOCs)
- Render Props
- Custom Hooks
- Context API with TypeScript
- Performance Optimization

## 🧪 Testing

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { store } from './store';
import Counter from './Counter';

test('increments counter', async () => {
  render(
    <Provider store={store}>
      <Counter />
    </Provider>
  );

  const button = screen.getByRole('button', { name: /increment/i });
  await userEvent.click(button);

  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
```

## 🔄 Migration Guide

Migrating from JavaScript to TypeScript:

1. Rename `.js` files to `.tsx` (for JSX) or `.ts`
2. Add type annotations gradually
3. Enable `strict` mode in `tsconfig.json`
4. Fix type errors incrementally
5. Add types for third-party libraries

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Guidelines

- Follow existing code style
- Include practical examples
- Update documentation
- Test your changes

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities.

---

**[Start Learning →](docs/how-to-use.md)** | **[Read the Motivation →](docs/motivation.md)**

*Found this guide helpful? Give it a ⭐️ on GitHub!*