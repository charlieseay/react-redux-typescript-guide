# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Recipes](#recipes)
- [Contributors](#contributors)

## Motivation

**Why use TypeScript with React and Redux?**

Combining React, Redux, and TypeScript provides a powerful development experience with strong type safety, better tooling, and improved maintainability. However, getting these technologies to work together effectively requires understanding their interactions and best practices.

**This guide helps you:**

- ✅ Achieve full type safety across your React/Redux application
- ✅ Reduce boilerplate while maintaining type inference
- ✅ Learn proven patterns for scalable applications
- ✅ Leverage TypeScript's features effectively with React and Redux
- ✅ Improve developer experience with better IDE support
- ✅ Catch errors at compile-time instead of runtime

**Who is this for?**

- Developers transitioning from JavaScript to TypeScript in React/Redux projects
- Teams establishing consistent patterns and conventions
- Anyone seeking to improve type safety in their applications
- Developers wanting to leverage TypeScript's full potential

[Read more about our motivation →](docs/motivation.md)

## How to Use This Guide

**Quick Start:**

1. **Beginners**: Start with installation and basic examples, then progress through each section
2. **Experienced Developers**: Jump to specific sections or use as a reference
3. **Teams**: Review together to establish conventions and adapt patterns to your needs

**Guide Structure:**

- 📚 **Getting Started**: Setup, configuration, and essential concepts
- ⚛️ **React with TypeScript**: Components, hooks, props, and state
- 🔄 **Redux with TypeScript**: Actions, reducers, store, and selectors
- 🚀 **Advanced Patterns**: HOCs, custom hooks, and optimization
- 📖 **Recipes**: Common use cases and solutions

**Learning Path:**

```
Installation → Basic Types → React Components → Redux Setup → Advanced Patterns → Recipes
```

[Read the complete guide on how to use this resource →](docs/how-to-use.md)

## Installation

### Prerequisites

- Node.js (>= 14.x)
- npm or yarn
- Basic knowledge of React and Redux
- Basic understanding of TypeScript

### Create a New Project

```bash
# Using Create React App with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install type definitions
npm install --save-dev @types/react-redux
```

### Add to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/node @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Initialize TypeScript config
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

type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age = 18 }) => {
  return <div>{name} is {age} years old</div>;
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

useEffect(() => {
  // Effect logic
}, []);
```

### Event Handlers

```typescript
const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  console.log(event.currentTarget);
};

const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  console.log(event.target.value);
};
```

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action creators
const increment = (amount: number) => ({
  type: INCREMENT,
  payload: amount
});

const decrement = (amount: number) => ({
  type: DECREMENT,
  payload: amount
});

// Action type union
type CounterAction = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;
```

### Reducers

```typescript
type CounterState = {
  value: number;
};

const initialState: CounterState = {
  value: 0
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

### Store and Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// Typed hooks
const useAppDispatch = () => useDispatch<AppDispatch>();
const useAppSelector = <T>(selector: (state: RootState) => T) => 
  useSelector(selector);

// Usage in components
const count = useAppSelector(state => state.counter.value);
const dispatch = useAppDispatch();
```

## Recipes

- [Async Actions with Thunks](docs/recipes/async-actions.md)
- [Form Handling](docs/recipes/forms.md)
- [API Integration](docs/recipes/api-integration.md)
- [Testing Components](docs/recipes/testing.md)
- [Migration from JavaScript](docs/recipes/migration.md)

## Contributors

Thank you to all contributors who help make this guide better!

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Star ⭐ the repository and share it with others!**