# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-purple.svg)](https://redux.js.org/)

## 📖 Documentation

- **[Motivation](./docs/motivation.md)** - Why this guide exists and what problems it solves
- **[How to Use This Guide](./docs/how-to-use.md)** - Navigation tips and learning paths

## 🎯 Quick Start

This guide provides type-safe patterns for building React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing one, you'll find practical examples and best practices.

### What's Inside

- ✅ Type-safe React components (functional and class-based)
- ✅ Redux integration with TypeScript
- ✅ Modern patterns with React Hooks
- ✅ Redux Toolkit examples
- ✅ Advanced typing techniques
- ✅ Testing strategies
- ✅ Migration guides

## 📚 Table of Contents

### Getting Started
- [Motivation](./docs/motivation.md) - Understanding the why
- [How to Use This Guide](./docs/how-to-use.md) - Getting the most from this resource
- Installation & Setup
- Project Configuration

### React with TypeScript
- Function Components
- Class Components
- Props and State
- Event Handlers
- Refs and DOM
- Context API
- Higher-Order Components
- Render Props

### Redux with TypeScript
- Actions
- Reducers
- Store Configuration
- Selectors
- Middleware
- Async Actions
- Connected Components

### React Hooks
- useState
- useEffect
- useContext
- useReducer
- useCallback
- useMemo
- useRef
- Custom Hooks

### Redux Toolkit
- configureStore
- createSlice
- createAsyncThunk
- createEntityAdapter
- RTK Query

### Advanced Patterns
- Discriminated Unions
- Type Guards
- Utility Types
- Generic Components
- Conditional Types
- Mapped Types

### Best Practices
- Code Organization
- Type Definitions
- Testing
- Performance
- Migration Strategies

## 🚀 Installation

```bash
# Create a new React TypeScript project
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux

# Or with yarn
yarn add @reduxjs/toolkit react-redux
```

## 💡 Quick Example

```typescript
import { createSlice, configureStore, PayloadAction } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';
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

// Infer types
type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// Typed hooks
const useAppDispatch = () => useDispatch<AppDispatch>();
const useAppSelector = <T>(selector: (state: RootState) => T) => useSelector(selector);

// Component
const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+</button>
      <button onClick={() => dispatch(counterSlice.actions.decrement())}>-</button>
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

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- React team for amazing documentation
- Redux team for Redux Toolkit
- TypeScript team for the powerful type system
- Community contributors

## 📞 Support

- ⭐ Star this repository
- 🐛 Report bugs via [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 Ask questions in [Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- 🐦 Follow [@piotrekwitek](https://twitter.com/piotrekwitek) for updates

---

**[Read the Motivation](./docs/motivation.md)** | **[Learn How to Use This Guide](./docs/how-to-use.md)**