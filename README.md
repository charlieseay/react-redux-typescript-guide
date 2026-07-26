# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

A comprehensive guide to using React, Redux, and TypeScript together with best practices and real-world examples.

## 📖 Documentation

- **[Motivation](./docs/motivation.md)** - Why this guide exists and what problems it solves
- **[How to Use This Guide](./docs/how-to-use.md)** - Getting started and making the most of this resource

## 🎯 What's Inside

This guide provides practical, type-safe patterns for building React applications with Redux and TypeScript. It covers everything from basic component typing to advanced Redux patterns with full type inference.

### Key Features

✅ **Production-Ready Examples** - All code is tested and ready to use

✅ **Type-Safe Patterns** - Leverage TypeScript's full power for better DX

✅ **Modern Practices** - Updated for React 18, Redux Toolkit, and TypeScript 5+

✅ **Progressive Learning** - Organized from basics to advanced topics

✅ **Real-World Solutions** - Patterns used in production applications

## 🚀 Quick Start

### Installation

```bash
# Create a new React TypeScript project
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux
```

### Basic Example

```typescript
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';
import React from 'react';

// Define state type
interface CounterState {
  value: number;
}

// Create slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 } as CounterState,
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
const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>
        Increment
      </button>
      <button onClick={() => dispatch(counterSlice.actions.decrement())}>
        Decrement
      </button>
    </div>
  );
};

// App
const App: React.FC = () => (
  <Provider store={store}>
    <Counter />
  </Provider>
);

export default App;
```

## 📚 Table of Contents

### Getting Started
- [Motivation](./docs/motivation.md)
- [How to Use This Guide](./docs/how-to-use.md)
- Installation & Setup
- Project Structure

### React with TypeScript
- Function Components
- Class Components
- Hooks (useState, useEffect, useReducer, etc.)
- Custom Hooks
- Event Handlers
- Forms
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
- Async Actions (Thunks)
- Redux Saga

### Advanced Patterns
- Type Inference
- Utility Types
- Generic Components
- Discriminated Unions
- Type Guards
- Advanced Redux Patterns
- Performance Optimization

### Testing
- Component Testing
- Redux Testing
- Integration Tests
- Type Testing

### Best Practices
- Code Organization
- Naming Conventions
- Error Handling
- Performance Tips
- Common Pitfalls

## 🤝 Contributing

Contributions are welcome! Please read our [How to Use This Guide](./docs/how-to-use.md#contributing) for details on how to contribute.

### Ways to Contribute

- 🐛 Report bugs and issues
- 💡 Suggest new features or improvements
- 📝 Improve documentation
- ✨ Submit pull requests
- 💬 Share feedback and ideas

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🌟 Support

If you find this guide helpful, please:
- ⭐ Star this repository
- 🐦 Share it on social media
- 📢 Tell your colleagues and friends
- 💖 Consider sponsoring the project

## 📞 Community

- **Issues**: [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- **Discussions**: [GitHub Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)

## 🔗 Related Resources

- [TypeScript Official Documentation](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Redux TypeScript Quick Start](https://redux.js.org/tutorials/typescript-quick-start)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

---

**Made with ❤️ by the community**
