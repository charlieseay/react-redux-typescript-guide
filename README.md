# React Redux TypeScript Guide

*"Complete guide to static typing in React & Redux apps using TypeScript"*

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> ### **Updated for TypeScript 5.x, React 18.x, and Redux Toolkit** :tada:

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

---

## Motivation & How to Use This Guide

### 🎯 Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides **production-ready patterns** and **best practices** to help you build type-safe applications with confidence.

**Read more:** [Motivation](./docs/motivation.md)

### 📚 How to Use

This guide is structured for developers at all levels:

- **Beginners**: Start with fundamentals and work through each section
- **Intermediate**: Jump to specific patterns you need
- **Advanced**: Explore advanced techniques and contribute your own

**Read more:** [How to Use This Guide](./docs/how-to-use.md)

### Key Benefits

✅ **Type Safety**: Catch errors at compile time, not runtime  
✅ **Better DX**: Enhanced autocomplete and IntelliSense  
✅ **Maintainability**: Self-documenting code with types  
✅ **Refactoring**: Confidently refactor with type checking  
✅ **Modern Patterns**: Up-to-date with latest best practices  

---

## Installation

### Prerequisites

```bash
node >= 14.x
npm >= 6.x
```

### Dependencies

```bash
npm install react react-dom redux react-redux
npm install -D typescript @types/react @types/react-dom @types/react-redux
```

### With Redux Toolkit (Recommended)

```bash
npm install @reduxjs/toolkit react-redux
npm install -D typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create or update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "bundler",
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

## React Types

### Function Components

```typescript
import { FC, ReactNode } from 'react';

// Simple component
const Button: FC<{ label: string }> = ({ label }) => (
  <button>{label}</button>
);

// With children
interface CardProps {
  title: string;
  children: ReactNode;
}

const Card: FC<CardProps> = ({ title, children }) => (
  <div>
    <h2>{title}</h2>
    {children}
  </div>
);
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

function Counter() {
  // Type inference works automatically
  const [count, setCount] = useState(0);
  
  // Explicit typing when needed
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
  
  return <div>{count}</div>;
}
```

---

## Redux Types

### With Redux Toolkit (Recommended)

```typescript
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';

// Define state
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

// Create slice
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

// Configure store
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Using in Components

```typescript
import { useAppDispatch, useAppSelector } from './store';
import { increment, decrement } from './store';

function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
```

---

## Recipes

### Event Handlers

```typescript
import { ChangeEvent, FormEvent } from 'react';

function Form() {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle submit
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} />
    </form>
  );
}
```

### Custom Hooks

```typescript
import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue] as const;
}
```

---

## Contributing

Contributions are welcome! Please read our [How to Use This Guide](./docs/how-to-use.md#contributing) for details on:

- Reporting issues
- Suggesting improvements
- Adding examples
- Submitting pull requests

---

## License

MIT License - see LICENSE file for details

---

## Additional Resources

- 📘 [Motivation](./docs/motivation.md) - Why this guide exists
- 📗 [How to Use](./docs/how-to-use.md) - Detailed usage instructions
- 🔗 [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- 🔗 [React Documentation](https://react.dev/)
- 🔗 [Redux Toolkit](https://redux-toolkit.js.org/)

---

**Made with ❤️ by the community**
