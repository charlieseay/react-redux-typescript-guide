# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## Motivation

**Why should you use this guide?**

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses the challenges of maintaining type safety across your application while minimizing boilerplate and following modern best practices.

**Key benefits:**
- ✅ **Type Safety**: Catch errors at compile time, not runtime
- 🚀 **Developer Experience**: Excellent IDE support with autocomplete and refactoring
- 📚 **Practical Examples**: Real-world patterns you can use immediately
- 🎯 **Best Practices**: Proven approaches for scalable applications
- 🔄 **Up-to-date**: Modern patterns using the latest features

**Who is this for?**
- Developers transitioning from JavaScript to TypeScript
- Teams establishing consistent patterns
- Anyone seeking to improve type safety in React/Redux apps

[Read more about the motivation →](docs/MOTIVATION.md)

## How to Use This Guide

**Quick Start:**

1. **Beginners**: Start from the top and work through sequentially
2. **Experienced Developers**: Jump to specific sections using the table of contents
3. **Teams**: Review together to align on patterns and practices

**Code Examples:**
- All examples are production-ready and can be copied directly
- Modify examples to fit your specific use cases
- Try examples in your own projects to reinforce learning

**Finding What You Need:**
- Browse by topic using the table of contents
- Search for specific terms using Ctrl/Cmd + F
- Check the Recipes section for common use cases

[Read the complete usage guide →](docs/HOW_TO_USE.md)

## Installation

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

For Redux Toolkit (recommended):

```bash
npm install --save @reduxjs/toolkit react-redux
```

## React

### Function Components

```typescript
import React from 'react';

type Props = {
  title: string;
  count: number;
};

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
      Clicked {count} times
    </button>
  );
};
```

## Redux

### Store Setup with Redux Toolkit

```typescript
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

const store = configureStore({
  reducer: rootReducer,
});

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

## Recipes

### Async Actions with Redux Toolkit

```typescript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
}

export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId: string) => {
    const response = await fetch(`/api/users/${userId}`);
    return (await response.json()) as User;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: { user: null as User | null, loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      });
  },
});

export default userSlice.reducer;
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this guide in your projects.

---

**Found this guide helpful?** Give it a ⭐️ to show your support!
