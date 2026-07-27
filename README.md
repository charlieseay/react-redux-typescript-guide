# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.2-purple.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and real-world patterns.

## 📖 About This Guide

This guide provides practical, production-ready patterns for building type-safe React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing codebase, you'll find actionable examples and best practices.

### 🎯 [Why This Guide? (Motivation)](./docs/motivation.md)

Learn about the challenges this guide addresses and how it can help your team build better applications.

### 📚 [How to Use This Guide](./docs/how-to-use.md)

Get the most out of this resource with our structured approach for different learning styles and use cases.

---

## 🚀 Quick Start

### Installation

```bash
npm install react react-redux redux @reduxjs/toolkit
npm install -D typescript @types/react @types/react-redux
```

### Basic Example

```typescript
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

// Define state type
interface CounterState {
  value: number;
}

// Create slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 } as CounterState,
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// Configure store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T) => 
  useSelector(selector);

// Component
function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>
        Increment
      </button>
    </div>
  );
}

// App
function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}
```

---

## 📋 Table of Contents

### Getting Started
- [Motivation](./docs/motivation.md) - Why use this guide?
- [How to Use](./docs/how-to-use.md) - Get the most from this resource
- Installation & Setup
- TypeScript Configuration

### React with TypeScript
- Function Components
- Hooks (useState, useEffect, useRef, etc.)
- Props & Children
- Events & Forms
- Context API
- Higher-Order Components
- Render Props

### Redux with TypeScript
- Store Configuration
- Actions & Action Creators
- Reducers
- Selectors
- Middleware
- Redux Toolkit

### React-Redux Integration
- Typed Hooks (useSelector, useDispatch)
- Connect HOC (Legacy)
- Typed Connected Components
- Performance Optimization

### Advanced Patterns
- Async Actions & Thunks
- RTK Query
- Normalized State
- Entity Adapters
- Slice Patterns
- Error Handling

### Best Practices
- Project Structure
- Naming Conventions
- Type Organization
- Testing Strategies
- Performance Tips

### Migration Guide
- JavaScript to TypeScript
- Class Components to Hooks
- Legacy Redux to Redux Toolkit
- Common Pitfalls

---

## 🎯 Key Features

- ✅ **Type Safety**: End-to-end type checking from actions to components
- ✅ **Modern Patterns**: Redux Toolkit, Hooks, and contemporary best practices
- ✅ **Production Ready**: Patterns used in real-world applications
- ✅ **Well Documented**: Clear explanations and comprehensive examples
- ✅ **Regularly Updated**: Kept current with ecosystem changes

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🙏 Acknowledgments

- React team for the amazing library
- Redux team for state management patterns
- TypeScript team for type safety
- All contributors to this guide

---

## 📞 Support

- 🐛 [Report Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 [Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- ⭐ Star this repository if you find it helpful!

---

**[Start Reading: Motivation →](./docs/motivation.md)**