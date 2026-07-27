# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Contributing](#contributing)
- [License](#license)

## Motivation

### Why This Guide?

Combining **React**, **Redux**, and **TypeScript** provides powerful benefits for building scalable web applications, but it can be challenging to get started. This guide exists to:

- 🎯 **Provide practical, production-ready examples** for common patterns
- 🔒 **Ensure type safety** across your entire application stack
- 📚 **Reduce the learning curve** when adopting TypeScript in React projects
- 🚀 **Improve developer experience** with better IDE support and autocomplete
- 🤝 **Establish best practices** for teams working with these technologies

### Key Benefits

- ✅ **Catch errors at compile-time** instead of runtime
- ✅ **Better refactoring** with confidence across large codebases
- ✅ **Self-documenting code** through type definitions
- ✅ **Enhanced IDE support** with intelligent autocomplete
- ✅ **Improved team collaboration** with clear type contracts

[Read more about the motivation →](docs/motivation.md)

## How to Use This Guide

### Quick Start

This guide is organized to support different learning styles:

#### 🎯 **Goal-Oriented**
Have a specific problem? Jump directly to the relevant section using the table of contents.

#### 📚 **Sequential Learning**
New to TypeScript with React? Start from the beginning and work through each section.

#### 🔍 **Reference**
Experienced developer? Use this as a quick reference for patterns and best practices.

### Prerequisites

Before using this guide, you should be familiar with:

- JavaScript (ES6+)
- React fundamentals (components, props, state, hooks)
- Redux concepts (actions, reducers, store)
- Basic TypeScript syntax

### Guide Structure

1. **Fundamentals** - Basic type definitions for React components
2. **Redux Integration** - Typing actions, reducers, and the store
3. **Advanced Patterns** - HOCs, render props, and custom hooks
4. **Best Practices** - Project structure and optimization

[Read the complete guide on how to use this resource →](docs/how-to-use.md)

## Installation

### Setting Up a New Project

```bash
# Create a new React app with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to your project
cd my-app

# Install Redux and React-Redux with TypeScript types
npm install redux react-redux
npm install --save-dev @types/react-redux
```

### Adding to an Existing Project

```bash
# Install TypeScript and types
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux types
npm install --save-dev @types/react-redux

# Initialize TypeScript configuration
npx tsc --init
```

### Recommended tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => {
  return <div>{name} is {age} years old</div>;
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const MyComponent = () => {
  const [count, setCount] = useState<number>(0);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};
```

### Event Handlers

```typescript
const MyComponent = () => {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log(event.currentTarget);
  };
  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
  };
  
  return (
    <>
      <button onClick={handleClick}>Click me</button>
      <input onChange={handleChange} />
    </>
  );
};
```

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action creators
export const increment = (amount: number) => ({
  type: INCREMENT,
  payload: amount,
});

export const decrement = (amount: number) => ({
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

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + action.payload };
    case DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore } from 'redux';
import { useSelector, TypedUseSelectorHook } from 'react-redux';

const store = createStore(counterReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

## Contributing

Contributions are welcome! Here's how you can help:

1. **Report issues** - Found a bug or have a suggestion? Open an issue
2. **Submit PRs** - Fix bugs, improve documentation, or add examples
3. **Share feedback** - Let us know what's working and what could be better
4. **Spread the word** - Star the repo and share with others

### Contribution Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Keep examples practical and production-ready

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Questions or suggestions?** Open an issue or join the discussion on [Gitter](https://gitter.im/react-redux-typescript-guide/Lobby).