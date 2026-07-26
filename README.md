# React & Redux in TypeScript - Complete Guide

> A comprehensive guide to using React and Redux with TypeScript, featuring static typing best practices and patterns.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Configuration & Dev Tools](#configuration--dev-tools)
- [Recipes](#recipes)
- [Examples](#examples)
- [Contributors](#contributors)

---

## Motivation & How to Use This Guide

### 🎯 Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- **Type-safe patterns** for React components and Redux architecture
- **Best practices** learned from real-world production applications
- **Complete examples** that you can copy and adapt
- **Progressive learning** from basics to advanced patterns

**👉 [Read the full motivation](./docs/motivation.md)** to understand the benefits and real-world impact.

### 📚 How to Use This Guide

This guide is designed for different learning styles and experience levels:

- **New to TypeScript?** Start from the beginning and work through each section
- **Experienced developer?** Jump to specific patterns you need
- **Need a quick reference?** Use the cheatsheets and code examples

**👉 [Read the complete usage guide](./docs/how-to-use.md)** for learning paths, tips, and how to get the most out of this resource.

### 🎓 What You'll Learn

- Setting up React + Redux + TypeScript projects
- Typing React components (functional and class-based)
- Type-safe Redux actions, reducers, and store
- Using React hooks with TypeScript
- Advanced patterns and best practices
- Common pitfalls and how to avoid them

### 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Install dependencies
npm install

# Run examples
npm start
```

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Recommended `tsconfig.json`:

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

---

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
const [count, setCount] = React.useState<number>(0);
const [user, setUser] = React.useState<User | null>(null);

const inputRef = React.useRef<HTMLInputElement>(null);
```

### Event Handlers

```typescript
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log('Clicked!');
};
```

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const ADD_TODO = 'ADD_TODO' as const;
const TOGGLE_TODO = 'TOGGLE_TODO' as const;

// Action creators
const addTodo = (text: string) => ({
  type: ADD_TODO,
  payload: text
});

const toggleTodo = (id: string) => ({
  type: TOGGLE_TODO,
  payload: id
});

// Action types union
type TodoAction = 
  | ReturnType<typeof addTodo>
  | ReturnType<typeof toggleTodo>;
```

### Reducers

```typescript
interface TodoState {
  items: Todo[];
  loading: boolean;
}

const initialState: TodoState = {
  items: [],
  loading: false
};

const todoReducer = (state = initialState, action: TodoAction): TodoState => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        items: [...state.items, { id: Date.now().toString(), text: action.payload }]
      };
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore } from 'redux';

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

## Configuration & Dev Tools

### Redux DevTools

```typescript
import { createStore, compose } from 'redux';

const composeEnhancers = 
  (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(rootReducer, composeEnhancers());
```

---

## Recipes

- [Typing connected components](./docs/recipes/connected-components.md)
- [Async actions with thunks](./docs/recipes/async-actions.md)
- [Using Redux Toolkit](./docs/recipes/redux-toolkit.md)
- [Testing strategies](./docs/recipes/testing.md)

---

## Examples

Check out the `/examples` directory for complete working examples:

- **Basic Counter** - Simple state management
- **Todo App** - CRUD operations with Redux
- **Async Data** - API calls and loading states
- **Advanced Patterns** - Complex real-world scenarios

---

## Contributors

Thanks to all contributors who have helped make this guide better!

[Contribution guidelines](./CONTRIBUTING.md)

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**