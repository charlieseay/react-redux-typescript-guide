# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with type-safe patterns and best practices.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation & How to Use](#motivation--how-to-use)
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Types](#advanced-types)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## Motivation & How to Use

### Why This Guide?

Combining React, Redux, and TypeScript provides powerful type safety for your applications, but it can be challenging to get right. This guide provides practical, production-ready patterns that you can use immediately in your projects.

**[📚 Read the Full Motivation →](docs/motivation.md)**

### How to Use This Guide

Whether you're just starting with TypeScript in React/Redux or looking for advanced patterns, this guide has you covered. Learn how to navigate the content, use the examples, and apply them to your projects.

**[📘 Read How to Use This Guide →](docs/how-to-use.md)**

### Quick Start

1. **New to TypeScript with React/Redux?** Start with [Motivation](docs/motivation.md) and [How to Use](docs/how-to-use.md)
2. **Looking for specific patterns?** Use the table of contents to jump to relevant sections
3. **Want to contribute?** Check out our [Contributing](#contributing) section

## Installation

### Create a New Project

```bash
# Create React app with TypeScript template
npx create-react-app my-app --template typescript
cd my-app

# Install Redux dependencies
npm install redux react-redux
npm install --save-dev @types/react-redux

# Optional: Install Redux Toolkit (recommended)
npm install @reduxjs/toolkit
```

### Add to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux
npm install --save-dev @types/react-redux
```

## React Types

### Functional Components

```typescript
import React from 'react';

type Props = {
  title: string;
  count: number;
};

const Component: React.FC<Props> = ({ title, count }) => (
  <div>
    <h1>{title}</h1>
    <p>Count: {count}</p>
  </div>
);

export default Component;
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
};

export default Counter;
```

## Redux Types

### Actions

```typescript
// Action types
enum ActionTypes {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
}

// Action interfaces
interface IncrementAction {
  type: ActionTypes.INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: ActionTypes.DECREMENT;
  payload: number;
}

// Union type for all actions
type CounterAction = IncrementAction | DecrementAction;

// Action creators
export const increment = (amount: number): IncrementAction => ({
  type: ActionTypes.INCREMENT,
  payload: amount,
});

export const decrement = (amount: number): DecrementAction => ({
  type: ActionTypes.DECREMENT,
  payload: amount,
});
```

### Reducers

```typescript
type CounterState = {
  value: number;
};

const initialState: CounterState = {
  value: 0,
};

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case ActionTypes.INCREMENT:
      return { value: state.value + action.payload };
    case ActionTypes.DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
};

export default counterReducer;
```

### Connected Components

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './actions';

type RootState = {
  counter: { value: number };
};

const CounterContainer: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment(1))}>+</button>
      <button onClick={() => dispatch(decrement(1))}>-</button>
    </div>
  );
};

export default CounterContainer;
```

## Advanced Types

### Generic Components

```typescript
type ListProps<T> = {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
};

function List<T>({ items, renderItem }: ListProps<T>) {
  return <ul>{items.map(renderItem)}</ul>;
}

export default List;
```

### Custom Hooks

```typescript
import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
```

## Recipes

For more detailed examples and patterns, check out:

- [Motivation](docs/motivation.md) - Understand why and when to use these patterns
- [How to Use This Guide](docs/how-to-use.md) - Get the most out of this resource

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**[⭐ Star this repo](https://github.com/piotrwitek/react-redux-typescript-guide)** if you find it helpful!

**[📚 Read the Motivation](docs/motivation.md)** | **[📘 How to Use This Guide](docs/how-to-use.md)**