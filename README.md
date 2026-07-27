# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and real-world patterns.

## 📖 About This Guide

This guide provides battle-tested patterns and best practices for building type-safe React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing one, you'll find practical examples and solutions to common challenges.

### Why Use This Guide?

- ✅ **Production-Ready Patterns**: Real-world examples from production applications
- ✅ **Type Safety**: Leverage TypeScript's full potential for safer code
- ✅ **Best Practices**: Community-vetted approaches to common problems
- ✅ **Up-to-Date**: Regular updates with latest TypeScript and React features
- ✅ **Comprehensive**: Covers components, hooks, Redux, and advanced patterns

👉 **[Read the Motivation](docs/motivation.md)** to understand why this guide exists and what problems it solves.

👉 **[Learn How to Use This Guide](docs/how-to-use.md)** for tips on getting the most out of this resource.

## 🚀 Quick Start

### Prerequisites

- Node.js 14+
- Basic knowledge of React, Redux, and TypeScript
- Familiarity with ES6+ JavaScript

### Installation

Create a new TypeScript React app:

```bash
npx create-react-app my-app --template typescript
cd my-app
```

Install Redux dependencies:

```bash
npm install @reduxjs/toolkit react-redux
```

## 📚 Table of Contents

### Getting Started
- [Motivation](docs/motivation.md) - Why this guide exists
- [How to Use This Guide](docs/how-to-use.md) - Getting the most out of this resource
- Installation & Setup
- Project Structure

### React Components
- Function Components
- Class Components
- Component Props
- Default Props
- Children Props

### React Hooks
- useState
- useEffect
- useContext
- useReducer
- useRef
- Custom Hooks

### Redux
- Actions
- Action Creators
- Reducers
- Store Configuration
- Selectors
- Async Actions
- Redux Toolkit

### Advanced Patterns
- Higher-Order Components (HOCs)
- Render Props
- Generic Components
- Utility Types
- Type Guards

### Best Practices
- Code Organization
- Type Inference
- Performance Optimization
- Testing
- Common Pitfalls

## 💡 Quick Examples

### Typed Function Component

```typescript
import { FC } from 'react';

interface Props {
  title: string;
  count: number;
  onIncrement: () => void;
}

const Counter: FC<Props> = ({ title, count, onIncrement }) => (
  <div>
    <h1>{title}</h1>
    <p>Count: {count}</p>
    <button onClick={onIncrement}>Increment</button>
  </div>
);

export default Counter;
```

### Typed Redux Slice (Redux Toolkit)

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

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
export default counterSlice.reducer;
```

### Custom Hook with TypeScript

```typescript
import { useState, useEffect } from 'react';

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

function useApi<T>(url: string): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

export default useApi;
```

## 🤝 Contributing

Contributions are welcome! Please feel free to:

- 🐛 Report bugs
- 💡 Suggest new features or patterns
- 📝 Improve documentation
- ✨ Submit pull requests

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the TypeScript, React, and Redux communities for their invaluable work.

## 📞 Support

- 🐛 [Report Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 [Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- ⭐ Star this repo if you find it helpful!

---

**[Get Started →](docs/how-to-use.md)**
