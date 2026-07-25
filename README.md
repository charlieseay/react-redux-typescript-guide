# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.5%2B-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18%2B-blue)](https://react.dev/)
[![Redux](https://img.shields.io/badge/Redux-4%2B-purple)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Advanced Patterns](#advanced-patterns)
- [Tools & Utilities](#tools--utilities)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- ✅ **Type-safe patterns** for React and Redux
- ✅ **Practical examples** you can use immediately
- ✅ **Best practices** from real-world projects
- ✅ **Modern approaches** using the latest features

**[Read more about the motivation →](docs/motivation.md)**

### Who Is This For?

- Developers new to TypeScript in React/Redux projects
- Teams standardizing TypeScript patterns
- Anyone wanting more maintainable React applications

## 📚 How to Use This Guide

### Quick Start

1. **Beginners**: Read sequentially from Introduction → React → Redux
2. **Experienced**: Jump to specific patterns you need
3. **Teams**: Use as a reference for establishing standards

**[Read the complete usage guide →](docs/how-to-use.md)**

### Code Examples

All examples are:
- ✅ Complete and runnable
- ✅ Following current best practices
- ✅ Fully typed with TypeScript

```typescript
// Example: Typed Function Component
import React from 'react';

interface Props {
  name: string;
  age: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => (
  <div>
    <h1>{name}</h1>
    <p>Age: {age}</p>
  </div>
);

export default UserProfile;
```

## 🚀 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Setup

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux Toolkit and React-Redux
npm install @reduxjs/toolkit react-redux

# Install type definitions
npm install --save-dev @types/react-redux
```

## ⚛️ React

### Function Components

```typescript
import React from 'react';

// With explicit return type
const Component: React.FC<Props> = (props) => {
  return <div>{props.children}</div>;
};

// With implicit return type (recommended)
const Component = (props: Props) => {
  return <div>{props.children}</div>;
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const Component = () => {
  // Type inference works automatically
  const [count, setCount] = useState(0);
  
  // Explicit type for complex state
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
  
  return <div>{count}</div>;
};
```

## 🔄 Redux

### Store Setup (Redux Toolkit)

```typescript
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

export const store = configureStore({
  reducer: rootReducer,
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

### Slices (Redux Toolkit)

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
```

## 🔥 Advanced Patterns

### Async Thunks

```typescript
import { createAsyncThunk } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
}

export const fetchUser = createAsyncThunk<User, string>(
  'users/fetch',
  async (userId: string) => {
    const response = await fetch(`/api/users/${userId}`);
    return response.json();
  }
);
```

### Generic Components

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
```

## 🛠 Tools & Utilities

### Recommended Tools

- **Redux Toolkit**: Official recommended approach for Redux
- **Redux DevTools**: Browser extension for debugging
- **TypeScript ESLint**: Linting for TypeScript
- **Prettier**: Code formatting

### Type Utilities

```typescript
// Extract action types
type AppActions = ReturnType<typeof counterSlice.actions[keyof typeof counterSlice.actions]>;

// Extract state type from slice
type CounterState = ReturnType<typeof counterSlice.reducer>;
```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

**[Read the complete usage guide for contribution guidelines →](docs/how-to-use.md#contributing)**

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🌟 Support

If you find this guide helpful:

- ⭐ Star this repository
- 🐦 Follow [@piotrekwitek](https://twitter.com/piotrekwitek)
- 📢 Share with your team
- 🤝 Contribute improvements

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

---

**Made with ❤️ by the community**
