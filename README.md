# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📚 Table of Contents

- [Motivation & How to Use](#-motivation--how-to-use)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Recipes](#recipes)
- [Contributing](#contributing)

## 🎯 Motivation & How to Use

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript. It offers:

- **Type Safety**: Catch bugs at compile-time with TypeScript's static typing
- **Better Developer Experience**: Enhanced IDE support with autocomplete and refactoring
- **Production-Ready Patterns**: Real-world examples you can use immediately
- **Best Practices**: Community-vetted patterns and solutions

**[📖 Read Full Motivation →](docs/MOTIVATION.md)**

### How to Use This Guide

This guide is organized for developers at all levels:

- **Beginners**: Start with basics and work through sequentially
- **Intermediate**: Jump to specific topics as needed
- **Advanced**: Use as a reference for complex patterns

**[📖 Read Complete Usage Guide →](docs/HOW_TO_USE.md)**

### Quick Start

```bash
# Create a new React TypeScript project
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### Learning Path

1. **Week 1**: Master component typing and props
2. **Week 2**: Learn Redux integration patterns
3. **Week 3**: Explore advanced TypeScript features
4. **Week 4**: Apply best practices to real projects

**[📖 See Detailed Learning Path →](docs/HOW_TO_USE.md#learning-path)**

---

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React and Redux
- Familiarity with TypeScript (or willingness to learn)

### Setting Up TypeScript

```bash
# For new projects
npx create-react-app my-app --template typescript

# For existing projects
npm install --save typescript @types/node @types/react @types/react-dom @types/jest
```

### Redux Setup

```bash
# Redux Toolkit (recommended)
npm install @reduxjs/toolkit react-redux

# Or traditional Redux
npm install redux react-redux
npm install --save-dev @types/react-redux
```

---

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

// Using React.FC
const Component: React.FC<Props> = ({ name, age = 0 }) => {
  return <div>{name} is {age} years old</div>;
};

// Using function declaration (recommended)
function Component({ name, age = 0 }: Props) {
  return <div>{name} is {age} years old</div>;
}
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

function Component() {
  // Type inference
  const [count, setCount] = useState(0);
  
  // Explicit typing
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
}
```

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action creators
const increment = (amount: number) => ({
  type: INCREMENT,
  payload: amount,
});

const decrement = (amount: number) => ({
  type: DECREMENT,
  payload: amount,
});

// Action types union
type CounterAction = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;
```

### Reducers

```typescript
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

function counterReducer(
  state = initialState,
  action: CounterAction
): CounterState {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + action.payload };
    case DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
}
```

### Store

```typescript
import { createStore } from 'redux';

const store = createStore(counterReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

## Recipes

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Connected Components

```typescript
import { connect, ConnectedProps } from 'react-redux';

const mapState = (state: RootState) => ({
  count: state.counter.value,
});

const mapDispatch = {
  increment,
  decrement,
};

const connector = connect(mapState, mapDispatch);

type PropsFromRedux = ConnectedProps<typeof connector>;

type Props = PropsFromRedux & {
  // Additional component props
};

const Component = ({ count, increment, decrement }: Props) => {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => increment(1)}>+</button>
      <button onClick={() => decrement(1)}>-</button>
    </div>
  );
};

export default connector(Component);
```

---

## Contributing

Contributions are welcome! Please feel free to:

- Report issues or bugs
- Suggest improvements or new patterns
- Submit pull requests with fixes or enhancements
- Share your experience and feedback

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

---

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Documentation](https://reactjs.org/docs/getting-started.html)

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**
