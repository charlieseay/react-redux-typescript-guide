# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📚 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Redux Toolkit](#redux-toolkit)
- [Recipes](#recipes)
- [Contributors](#contributors)

---

## Motivation & How to Use This Guide

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- ✅ **Type Safety**: Catch errors at compile-time, not runtime
- ✅ **Better DX**: Enhanced IDE support with autocomplete and refactoring
- ✅ **Best Practices**: Proven patterns from real-world applications
- ✅ **Less Boilerplate**: Modern approaches with Redux Toolkit
- ✅ **Learning Resource**: From basics to advanced patterns

**[📖 Read the full motivation →](docs/motivation.md)**

### How to Use This Guide

This guide works as both a **tutorial** and a **reference**:

#### For Beginners
- Start from the top and work through sections sequentially
- Type out examples yourself to learn by doing
- Build small projects to practice each concept

#### For Experienced Developers
- Jump to specific sections as needed
- Use as a reference for patterns and best practices
- Adopt patterns incrementally in your codebase

**[📖 Read the complete usage guide →](docs/how-to-use.md)**

### Quick Start

```bash
# Clone this repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Install dependencies
npm install

# Start exploring the examples
```

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Recommended `tsconfig.json`:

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

---

## React Types Cheatsheet

### Function Components

```typescript
import { FC, ReactNode } from 'react';

interface Props {
  title: string;
  children?: ReactNode;
}

const Component: FC<Props> = ({ title, children }) => {
  return (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const Component = () => {
  const [count, setCount] = useState<number>(0);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
  
  return <div>{count}</div>;
};
```

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action Types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action Creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// Action Union Type
type CounterAction = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;
```

### Reducers

```typescript
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0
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
```

### Store

```typescript
import { createStore } from 'redux';

const store = createStore(counterReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

## Redux Toolkit

**Recommended approach for new projects:**

```typescript
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

// Slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    }
  }
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Store
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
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

---

## Recipes

### Async Actions with Thunks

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

### Connected Components

```typescript
import { useAppSelector, useAppDispatch } from './hooks';
import { increment, decrement } from './counterSlice';

const Counter = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  
  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
};
```

---

## Contributors

Thank you to all contributors who have helped make this guide better!

---

## License

MIT License

---

## Support

If you find this guide helpful:

- ⭐ Star this repository
- 🐛 Report issues
- 💡 Suggest improvements
- 🤝 Contribute via pull requests

**[Join the discussion on Gitter →](https://gitter.im/react-redux-typescript-guide/Lobby)**
