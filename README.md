# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 About This Guide

This guide provides practical examples and best practices for using React, Redux, and TypeScript together in production applications. Whether you're starting a new project or adding TypeScript to an existing one, you'll find patterns and solutions here.

### 🎯 [Why This Guide? (Motivation)](docs/motivation.md)

Learn about the benefits of using React, Redux, and TypeScript together, and why this guide was created.

### 🚀 [How to Use This Guide](docs/how-to-use.md)

Get started quickly with our guide on navigating the documentation, understanding code examples, and applying patterns to your projects.

---

## Table of Contents

### Getting Started
- [Installation & Setup](#installation--setup)
- [Project Configuration](#project-configuration)
- [Motivation](docs/motivation.md) - Why use this guide?
- [How to Use](docs/how-to-use.md) - Navigate and apply this guide effectively

### React Types
- [Function Components](#function-components)
- [Class Components](#class-components)
- [Hooks](#hooks)
- [Event Handlers](#event-handlers)
- [Props & State](#props--state)

### Redux Types
- [Actions](#actions)
- [Reducers](#reducers)
- [Store](#store)
- [Connected Components](#connected-components)
- [Async Actions](#async-actions)

### Advanced Patterns
- [Type-Safe Actions](#type-safe-actions)
- [Selectors](#selectors)
- [Middleware](#middleware)
- [Testing](#testing)

### Recipes
- [Common Patterns](#common-patterns)
- [Migration Guide](#migration-guide)
- [Best Practices](#best-practices)

---

## Quick Start

### Installation & Setup

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install type definitions
npm install --save-dev @types/react-redux
```

### Basic Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';

interface Props {
  title: string;
}

const MyComponent: React.FC<Props> = ({ title }) => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default MyComponent;
```

---

## Documentation Sections

### Function Components

```typescript
// Basic function component
interface Props {
  name: string;
  age?: number;
}

const Greeting: React.FC<Props> = ({ name, age }) => {
  return <div>Hello {name}, {age && `you are ${age} years old`}</div>;
};
```

### Hooks

```typescript
// useState with TypeScript
const [count, setCount] = useState<number>(0);

// useReducer with TypeScript
type Action = { type: 'increment' } | { type: 'decrement' };
const reducer = (state: number, action: Action) => {
  switch (action.type) {
    case 'increment': return state + 1;
    case 'decrement': return state - 1;
  }
};
const [state, dispatch] = useReducer(reducer, 0);
```

### Redux Store

```typescript
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

See [CONTRIBUTING.md](CONTRIBUTING.md) for more details.

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Redux Documentation](https://redux.js.org/)
- [React Redux Documentation](https://react-redux.js.org/)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**
