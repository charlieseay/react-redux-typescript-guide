# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📚 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Redux Toolkit](#redux-toolkit)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## Motivation & How to Use This Guide

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript. It offers:

- **Type Safety**: Leverage TypeScript to catch errors at compile-time
- **Best Practices**: Learn proven patterns used in production applications
- **Practical Examples**: Real-world code samples you can use immediately
- **Modern Patterns**: Up-to-date with the latest React and Redux features

**📖 Read more**: [Full Motivation](./docs/motivation.md)

### How to Use This Guide

This guide is organized progressively from basic to advanced topics. You can:

- **Follow sequentially** if you're new to React + Redux + TypeScript
- **Jump to specific sections** if you're looking for particular patterns
- **Use as a reference** when implementing features in your projects

**📖 Read more**: [How to Use This Guide](./docs/how-to-use.md)

### Quick Start

```bash
# Create a new React + TypeScript project
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux
npm install --save-dev @types/react-redux
```

### Who Is This For?

- Developers transitioning from JavaScript to TypeScript in React/Redux projects
- Teams establishing consistent patterns for React + Redux + TypeScript
- Anyone seeking practical, real-world examples of type-safe Redux patterns

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Dependencies

```bash
# Core dependencies
npm install react react-dom redux react-redux

# TypeScript
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux

# Redux Toolkit (recommended)
npm install @reduxjs/toolkit
```

## React

### Function Components

```typescript
import React from 'react';

interface Props {
  title: string;
  count: number;
}

const MyComponent: React.FC<Props> = ({ title, count }) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
    </div>
  );
};

export default MyComponent;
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
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
};
```

## Redux

### Store Setup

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

## Redux Toolkit

### Creating a Slice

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

## Recipes

### Async Actions with createAsyncThunk

```typescript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
}

export const fetchUser = createAsyncThunk<User, string>(
  'users/fetchUser',
  async (userId: string) => {
    const response = await fetch(`/api/users/${userId}`);
    return response.json();
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null as User | null,
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch user';
      });
  },
});

export default userSlice.reducer;
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have questions?** Open an issue or join our [Gitter chat](https://gitter.im/react-redux-typescript-guide/Lobby)!