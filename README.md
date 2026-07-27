# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

Integrating React, Redux, and TypeScript can be challenging. This guide provides:

- **Type-Safe Patterns**: End-to-end type safety from actions to components
- **Best Practices**: Production-tested patterns and conventions
- **Practical Examples**: Real-world code you can use immediately
- **Modern Approaches**: Up-to-date with the latest React and Redux features

### Who Is This For?

- Developers transitioning from JavaScript to TypeScript
- Teams establishing TypeScript conventions
- Engineers improving type safety in existing applications
- Anyone wanting to leverage TypeScript's full potential with React/Redux

[Read more about our motivation →](docs/motivation.md)

## 📖 How to Use This Guide

### For Beginners

1. Start with the basics section
2. Follow examples in order
3. Practice each pattern in a small project
4. Progress to intermediate topics

### For Experienced Developers

1. Skim basics to understand conventions
2. Focus on intermediate and advanced sections
3. Use recipes as a reference
4. Adapt patterns to your needs

### For Teams

1. Review together to establish conventions
2. Start with a pilot project
3. Create team-specific examples
4. Document any deviations
5. Regularly review and update

[Read the complete usage guide →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

- Node.js 14+ and npm/yarn
- Basic knowledge of React, Redux, and TypeScript

### Setting Up a New Project

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### Adding to Existing Project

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

## 📚 Documentation

The guide is organized into the following sections:

### Core Concepts

- **React Components**: Typing functional and class components
- **Redux Store**: Setting up a type-safe store
- **Actions & Reducers**: Creating typed actions and reducers
- **Hooks**: Using React hooks with TypeScript
- **Selectors**: Type-safe state selection

### Advanced Topics

- **Async Actions**: Typing thunks and async logic
- **Middleware**: Creating typed middleware
- **HOCs**: Higher-order components with TypeScript
- **Testing**: Testing strategies for TypeScript React/Redux

### Recipes

- Common patterns and solutions
- Performance optimization
- Error handling
- Code organization

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines

- Ensure code examples are complete and runnable
- Follow existing code style and conventions
- Add comments to explain complex patterns
- Update documentation for any changes
- Test examples before submitting

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- React team for the amazing framework
- Redux team for state management patterns
- TypeScript team for the powerful type system
- All contributors to this guide

---

**[⬆ back to top](#react-redux-typescript-guide)**
