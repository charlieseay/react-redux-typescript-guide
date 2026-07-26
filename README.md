# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://react.dev/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

## 📖 About This Guide

This guide provides a comprehensive collection of **type-safe patterns** for using React with Redux in TypeScript. It's designed to help developers write maintainable, scalable applications with excellent type safety and developer experience.

### 🎯 [Read the Motivation](./docs/motivation.md)

Learn why this guide exists and how React + Redux + TypeScript can improve your development workflow.

### 🚀 [How to Use This Guide](./docs/how-to-use.md)

Get started with a structured learning path, whether you're a beginner or experienced developer.

## Table of Contents

- [Getting Started](#getting-started)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [React-Redux Integration](#react-redux-integration)
- [Advanced Patterns](#advanced-patterns)
- [Best Practices](#best-practices)
- [Examples](#examples)
- [Contributing](#contributing)

## Getting Started

### Installation

```bash
npm install react redux react-redux @reduxjs/toolkit
npm install -D typescript @types/react @types/react-redux
```

### Quick Links

- 📚 [Motivation](./docs/motivation.md) - Why use this guide?
- 📖 [How to Use](./docs/how-to-use.md) - Learning paths and navigation
- 💡 [Examples](./examples) - Working code examples
- 🤝 [Contributing](./CONTRIBUTING.md) - Help improve this guide

## React Types

### Function Components

```typescript
import { FC } from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const Counter = () => {
  const [count, setCount] = useState<number>(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};
```

## Redux Types

### Actions

```typescript
interface IncrementAction {
  type: 'INCREMENT';
  payload: number;
}

interface DecrementAction {
  type: 'DECREMENT';
  payload: number;
}

type CounterAction = IncrementAction | DecrementAction;
```

### Reducers

```typescript
interface CounterState {
  value: number;
}

const initialState: CounterState = { value: 0 };

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case 'INCREMENT':
      return { value: state.value + action.payload };
    case 'DECREMENT':
      return { value: state.value - action.payload };
    default:
      return state;
  }
};
```

## React-Redux Integration

### Using Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  
  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch({ type: 'INCREMENT', payload: 1 })}>
        +
      </button>
    </div>
  );
};
```

## Advanced Patterns

For advanced patterns including:

- Generic components
- Discriminated unions
- Type guards
- Utility types
- Custom hooks
- HOC patterns

Please refer to the full guide sections.

## Best Practices

1. **Use TypeScript strict mode** - Enable `strict: true` in `tsconfig.json`
2. **Prefer type inference** - Let TypeScript infer types when possible
3. **Use discriminated unions** - For action types and state variants
4. **Create typed hooks** - Pre-typed `useSelector` and `useDispatch`
5. **Organize by feature** - Group related types, actions, and reducers

## Examples

Check out the [examples directory](./examples) for complete working applications:

- Basic Counter
- Todo List
- Async Data Fetching
- Form Handling
- Authentication Flow

## Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) to learn how you can help improve this guide.

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new patterns
- 📝 Improve documentation
- ✨ Add examples
- 🔍 Review pull requests

## Resources

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**[⬆ back to top](#table-of-contents)**
