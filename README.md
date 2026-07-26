# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with type safety and best practices.

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Guide Sections](#guide-sections)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide exists to help developers build type-safe React applications with Redux using TypeScript. It provides practical patterns and real-world examples that you can use immediately in your projects.

**Why use this guide?**

- ✅ **Type Safety**: Catch errors at compile time, not runtime
- ✅ **Best Practices**: Learn proven patterns from production applications
- ✅ **Modern Patterns**: Up-to-date with the latest React, Redux, and TypeScript features
- ✅ **Practical Examples**: Real code you can copy and adapt
- ✅ **Progressive Learning**: From basics to advanced topics

**Read more:** [Full Motivation →](docs/motivation.md)

## 📚 How to Use This Guide

This guide is organized to support different learning styles and experience levels:

### For Beginners
Start from the beginning and work through each section sequentially. Try the examples in your own project as you go.

### For Experienced Developers
Jump to specific sections using the table of contents. Use this guide as a reference for patterns you haven't encountered.

### For Teams
Use this guide to establish common patterns and conventions. Reference it during code reviews and onboarding.

**Read more:** [How to Use This Guide →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Create a New Project

```bash
# Using Create React App with TypeScript template
npx create-react-app my-app --template typescript
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### Add to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with TypeScript support
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Initialize TypeScript configuration
npx tsc --init
```

## ⚡ Quick Start

Here's a minimal example to get you started:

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
import { increment } from './actions';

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

### Fundamentals
- React Component Types
- Props and State Typing
- Event Handling
- Refs and DOM Types

### React Patterns
- Functional Components
- Hooks (useState, useEffect, useContext, etc.)
- Custom Hooks
- Higher-Order Components
- Render Props
- Context API

### Redux Patterns
- Actions and Action Creators
- Reducers
- Store Configuration
- Selectors
- Middleware
- Redux Toolkit

### Integration
- Connected Components
- Hooks (useSelector, useDispatch)
- Type-Safe Dispatch
- Async Actions (Thunks, Sagas)

### Advanced Topics
- Generic Components
- Utility Types
- Type Guards
- Discriminated Unions
- Advanced Redux Patterns

### Testing
- Component Testing
- Redux Testing
- Type Testing

### Tools and Configuration
- TypeScript Configuration
- ESLint and Prettier
- IDE Setup

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Issues**: Found a bug or have a suggestion? [Open an issue](../../issues)
2. **Submit PRs**: Have an improvement? Submit a pull request
3. **Share Feedback**: Let us know what's working and what isn't
4. **Spread the Word**: Share this guide with others who might find it useful

### Development

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git
cd react-redux-typescript-guide

# Install dependencies
npm install

# Make your changes
# ...

# Submit a pull request
```

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🌟 Support

If you find this guide helpful, please consider:

- ⭐ Starring the repository
- 🐦 Sharing it on social media
- 📝 Writing about it on your blog
- 💬 Recommending it to colleagues

## 📞 Contact

- **Issues**: [GitHub Issues](../../issues)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)
- **Website**: [piotrwitek.github.io](https://piotrwitek.github.io)

---

**Happy coding with React, Redux, and TypeScript!** 🚀
