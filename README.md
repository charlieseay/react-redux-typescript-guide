# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764ABC.svg)](https://redux.js.org/)

A comprehensive guide to using React, Redux, and TypeScript together with best practices, patterns, and real-world examples.

## 📚 Table of Contents

- [Motivation](docs/motivation.md) - Why use this guide and what problems it solves
- [How to Use This Guide](docs/how-to-use.md) - Navigation tips and learning path
- [Getting Started](#getting-started)
- [Quick Reference](#quick-reference)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

Combining React, Redux, and TypeScript provides powerful type safety and developer experience benefits, but it can be challenging to get right. This guide helps you:

- **Write type-safe code** across your entire React/Redux application
- **Reduce boilerplate** while maintaining strong typing
- **Follow best practices** for modern React and Redux development
- **Improve productivity** with better IDE support and compile-time checks

[Read more about the motivation →](docs/motivation.md)

## 📖 How to Use This Guide

This guide is designed for developers at all levels:

- **Beginners**: Start from the beginning and work through sequentially
- **Experienced**: Jump to specific sections using the table of contents
- **Teams**: Use as a reference for establishing coding standards

### Quick Start

1. Review the [prerequisites](docs/how-to-use.md#prerequisites)
2. Follow the [learning path](docs/how-to-use.md#learning-path)
3. Copy and adapt [code examples](docs/how-to-use.md#using-code-examples)
4. Apply patterns to your projects

[Read the complete usage guide →](docs/how-to-use.md)

## 🚀 Getting Started

### Installation

For a new project:

```bash
# Create React app with TypeScript
npx create-react-app my-app --template typescript
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

For an existing project:

```bash
# Install TypeScript and types
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux

# Initialize TypeScript
npx tsc --init
```

### Basic Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Typed hooks
const useAppSelector = useSelector.withTypes<RootState>();
const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// Component
const Counter: React.FC = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
```

## 📋 Quick Reference

### Component Typing

```typescript
// Function component with props
type Props = {
  name: string;
  age?: number;
};

const Component: React.FC<Props> = ({ name, age }) => {
  return <div>{name}</div>;
};
```

### Redux Typing

```typescript
// Action types
type Action = 
  | { type: 'INCREMENT'; payload: number }
  | { type: 'DECREMENT'; payload: number };

// Reducer
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + action.payload };
    case 'DECREMENT':
      return { count: state.count - action.payload };
    default:
      return state;
  }
};
```

### Hooks Typing

```typescript
// useState
const [count, setCount] = useState<number>(0);

// useReducer
const [state, dispatch] = useReducer<React.Reducer<State, Action>>(reducer, initialState);

// useRef
const inputRef = useRef<HTMLInputElement>(null);
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Issues**: Found a bug or have a suggestion? [Open an issue](../../issues)
2. **Improve Documentation**: Submit PRs to clarify or expand content
3. **Add Examples**: Contribute new patterns or use cases
4. **Share Feedback**: Let us know what's helpful or what's missing

### Guidelines

- Follow existing code style and conventions
- Include clear examples with comments
- Test code samples before submitting
- Update relevant documentation

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the TypeScript, React, and Redux communities for their excellent work and documentation.

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have questions?** Check out the [How to Use This Guide](docs/how-to-use.md) or [open an issue](../../issues).