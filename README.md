# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)

A comprehensive guide to using React, Redux, and TypeScript together with best practices, patterns, and real-world examples.

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

TypeScript has become the standard for building scalable React applications, and Redux remains one of the most popular state management solutions. However, combining these technologies effectively requires understanding specific patterns and best practices.

This guide exists to:

- **Reduce Complexity**: Simplify the learning curve for developers new to TypeScript with React and Redux
- **Promote Best Practices**: Share battle-tested patterns used in production applications
- **Improve Type Safety**: Help you leverage TypeScript's full potential for catching bugs at compile-time
- **Enhance Developer Experience**: Show you how to get the most out of IDE features like autocomplete and refactoring
- **Stay Current**: Keep up with the latest recommendations from the React and Redux teams

### What You'll Learn

✅ How to properly type Redux actions, reducers, and store
✅ Patterns for connecting React components with type safety
✅ Working with Redux Toolkit and TypeScript
✅ Handling async operations with proper typing
✅ Testing strategies for TypeScript Redux applications
✅ Performance optimization techniques
✅ Migration strategies from JavaScript to TypeScript

### Who Is This For?

- React developers adding TypeScript to their projects
- TypeScript developers learning Redux
- Teams establishing coding standards
- Anyone building production React Redux applications

[Read more about the motivation →](docs/motivation.md)

## 📖 How to Use This Guide

### Quick Start

This guide is organized to serve both as a tutorial and a reference:

**For Beginners**: Start with the [Getting Started](#getting-started) section and work through sequentially.

**For Experienced Developers**: Jump to specific sections using the table of contents or search for patterns you need.

**For Teams**: Use this as a style guide and reference during code reviews.

### Guide Structure

```
├── Fundamentals
│   ├── Setup & Configuration
│   ├── Basic Types
│   └── Simple Examples
├── Patterns & Recipes
│   ├── Actions & Action Creators
│   ├── Reducers
│   ├── Connected Components
│   └── Async Operations
├── Advanced Topics
│   ├── Advanced Typing
│   ├── Performance
│   └── Testing
└── Best Practices
    ├── Do's and Don'ts
    └── Migration Guide
```

### Code Examples

All examples are:
- ✅ Production-ready
- ✅ Fully typed
- ✅ Following current best practices
- ✅ Tested and verified

[Read the complete usage guide →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React and Redux
- Basic TypeScript understanding

### Create a New Project

```bash
# Create React app with TypeScript template
npx create-react-app my-app --template typescript
cd my-app

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux

# Install type definitions
npm install --save-dev @types/react-redux
```

### Add to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with TypeScript support
npm install @reduxjs/toolkit react-redux
npm install --save-dev @types/react-redux

# Initialize TypeScript configuration
npx tsc --init
```

## 🎓 Getting Started

### Your First Typed Redux Store

```typescript
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

// Create store
export const store = configureStore({
  reducer: rootReducer,
});

// Infer types from the store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Using in Components

```typescript
import React from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { increment } from './counterSlice';

function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>Increment</button>
    </div>
  );
}
```

## 📚 Documentation

### Core Concepts

- [Type-Safe Actions](docs/actions.md)
- [Typed Reducers](docs/reducers.md)
- [Connected Components](docs/components.md)
- [Async Operations](docs/async.md)
- [Selectors](docs/selectors.md)

### Advanced Topics

- [Redux Toolkit](docs/redux-toolkit.md)
- [Performance Optimization](docs/performance.md)
- [Testing](docs/testing.md)
- [Migration Guide](docs/migration.md)

### Recipes

- [Common Patterns](docs/patterns.md)
- [Error Handling](docs/error-handling.md)
- [Middleware](docs/middleware.md)
- [DevTools](docs/devtools.md)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Ways to Contribute

- 🐛 Report bugs and issues
- 💡 Suggest new patterns or improvements
- 📝 Improve documentation
- ✨ Submit pull requests
- 💬 Help others in discussions

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

### Code of Conduct

Please be respectful and constructive. We're all here to learn and improve.

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- The React team for amazing documentation
- The Redux team for Redux Toolkit
- The TypeScript team for continuous improvements
- All contributors who have helped improve this guide

## 📞 Support

- 💬 [Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- 🐛 [Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 🌟 Star this repo if you find it helpful!

---

**Made with ❤️ by the community**
