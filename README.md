# React Redux TypeScript Guide

[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-purple.svg)](https://redux.js.org/)

A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

## 📖 Table of Contents

- [Motivation](./docs/motivation.md) - Why this guide exists and what problems it solves
- [How to Use This Guide](./docs/how-to-use.md) - Get the most out of this resource
- [Getting Started](#getting-started)
- [Core Concepts](#core-concepts)
- [Examples](#examples)
- [Contributing](#contributing)

## 🎯 Motivation

Combining React, Redux, and TypeScript provides powerful type safety and developer experience, but it can be challenging to get right. This guide provides:

- ✅ **Type-safe patterns** that scale from small to large applications
- ✅ **Modern best practices** using React Hooks and Redux Toolkit
- ✅ **Production-ready code** you can use immediately
- ✅ **Progressive learning path** from basics to advanced patterns

**[Read the full motivation →](./docs/motivation.md)**

## 📚 How to Use This Guide

Whether you're a beginner or an experienced developer, this guide has something for you:

- **Beginners**: Start from the basics and work through examples
- **Intermediate**: Use as a reference for specific patterns
- **Advanced**: Explore advanced patterns and contribute improvements

**[Read the complete usage guide →](./docs/how-to-use.md)**

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ 
- Basic knowledge of React
- Basic knowledge of TypeScript
- Familiarity with Redux concepts (helpful but not required)

### Quick Start

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript
cd my-app

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux
npm install --save-dev @types/react-redux

# Start development
npm start
```

## 🎓 Core Concepts

### 1. Type-Safe Actions

```typescript
import { createAction } from '@reduxjs/toolkit';

// Automatically typed action creators
export const increment = createAction('counter/increment');
export const addTodo = createAction<{ text: string; id: string }>('todos/add');
```

### 2. Type-Safe Reducers

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 } as CounterState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    addAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});
```

### 3. Type-Safe Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### 4. Type-Safe Components

```typescript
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

## 💡 Examples

Explore practical examples in the `/examples` directory:

- Basic counter app
- Todo list with async actions
- Form handling with validation
- Advanced patterns and optimizations

## 🤝 Contributing

Contributions are welcome! This guide improves through community feedback and contributions.

### How to Contribute

1. **Report Issues**: Found something unclear? [Open an issue](../../issues)
2. **Suggest Improvements**: Have a better pattern? Share it!
3. **Submit PRs**: Fix typos, add examples, improve documentation
4. **Share Feedback**: Let us know what's helpful and what's not

### Contribution Guidelines

- Follow existing code style and patterns
- Include working code examples
- Add tests where applicable
- Update documentation
- Be respectful and constructive

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their excellent work and documentation.

## 📞 Support

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Twitter**: [@piotrekwitek](https://twitter.com/piotrekwitek)

---

**[Start Learning →](./docs/how-to-use.md)** | **[Understand the Motivation →](./docs/motivation.md)**
