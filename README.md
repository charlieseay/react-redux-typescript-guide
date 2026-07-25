# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

A comprehensive guide to using React, Redux, and TypeScript together with best practices, patterns, and real-world examples.

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Quick Start](#quick-start)
- [Guide Sections](#guide-sections)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide exists to help developers successfully combine React, Redux, and TypeScript in production applications. While each technology is powerful on its own, using them together can be challenging without proper guidance.

### Why This Guide?

- **Type Safety**: Leverage TypeScript's type system to catch errors at compile-time
- **Better Developer Experience**: Get autocomplete, IntelliSense, and refactoring support
- **Maintainability**: Make your codebase easier to understand and modify
- **Best Practices**: Learn patterns that scale well in production applications
- **Up-to-date**: Stay current with the latest versions and features

[Read more about the motivation →](docs/motivation.md)

## 📖 How to Use This Guide

This guide is designed to be both a learning resource and a reference manual.

### For Beginners

1. Start with the basics and setup sections
2. Follow the examples in order
3. Experiment with the code in your own projects
4. Build incrementally from simple to complex patterns

### For Experienced Developers

1. Use as a quick reference for specific patterns
2. Jump directly to relevant sections
3. Compare different approaches for your use case
4. Adopt best practices in existing codebases

[Read the complete usage guide →](docs/how-to-use.md)

## 🚀 Quick Start

### Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### Basic Example

```typescript
// store.ts
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

```typescript
// hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

```typescript
// Component.tsx
import React from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { increment } from './counterSlice';

const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>Increment</button>
    </div>
  );
};

export default Counter;
```

## 📋 Guide Sections

### 1. Setup and Configuration
- TypeScript configuration
- Project structure
- Development tools

### 2. React Components
- Functional components
- Props and state typing
- Event handlers
- Refs and forwarding refs

### 3. Redux Basics
- Actions and action creators
- Reducers
- Store configuration
- Selectors

### 4. React-Redux Integration
- Connected components
- Hooks (`useSelector`, `useDispatch`)
- Custom hooks

### 5. Redux Toolkit
- `createSlice`
- `createAsyncThunk`
- RTK Query

### 6. Advanced Patterns
- Async actions
- Middleware
- Performance optimization
- Testing strategies

### 7. Best Practices
- Code organization
- Type reusability
- Common pitfalls
- Migration strategies

## 🤝 Contributing

Contributions are welcome! This guide is maintained by the community for the community.

### How to Contribute

1. **Report Issues**: Found a mistake or outdated information? [Open an issue](../../issues)
2. **Suggest Improvements**: Have a better pattern or example? Submit a pull request
3. **Share Feedback**: Let us know what's helpful and what could be improved
4. **Add Examples**: Contribute real-world examples from your projects

### Contribution Guidelines

- Ensure code examples are complete and working
- Follow existing formatting and style conventions
- Include explanations for complex patterns
- Test examples with the latest versions of dependencies
- Update documentation when adding new sections

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors who have helped make this guide better!

## 📞 Support

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Star this repository** if you find it helpful! ⭐
