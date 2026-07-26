# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📖 Table of Contents

### Getting Started
- [Motivation](./docs/motivation.md) - Why use this guide and what problems it solves
- [How to Use This Guide](./docs/how-to-use.md) - Learning path and best practices

### Core Concepts
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [React-Redux Integration](#react-redux-integration)

### Advanced Topics
- [Advanced Patterns](#advanced-patterns)
- [Tools and Utilities](#tools-and-utilities)
- [Testing](#testing)

---

## 🎯 Motivation

This guide provides practical patterns for using TypeScript with React and Redux. It helps you:

- ✅ Achieve end-to-end type safety
- ✅ Reduce boilerplate code
- ✅ Improve developer experience with better autocomplete
- ✅ Catch errors at compile time instead of runtime
- ✅ Make refactoring safer and easier

**[Read more about the motivation →](./docs/motivation.md)**

## 📚 How to Use This Guide

This guide is designed for both beginners and experienced developers:

- **New to TypeScript?** Start with the basics and work through examples
- **Experienced developer?** Jump to specific patterns you need
- **Building a new app?** Use this as a reference for best practices
- **Refactoring existing code?** Adopt patterns incrementally

**[Read the complete usage guide →](./docs/how-to-use.md)**

---

## React Types

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => (
  <div>
    {name} is {age} years old
  </div>
);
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

## Redux Types

### Actions

```typescript
type Action = 
  | { type: 'ADD_TODO'; payload: { text: string } }
  | { type: 'REMOVE_TODO'; payload: { id: number } };
```

### Reducers

```typescript
type State = {
  todos: Array<{ id: number; text: string }>;
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TODO':
      return { ...state, todos: [...state.todos, { id: Date.now(), text: action.payload.text }] };
    default:
      return state;
  }
};
```

## React-Redux Integration

### Using Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';

type RootState = {
  todos: Array<{ id: number; text: string }>;
};

const MyComponent: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch();
  
  return <div>{todos.length} todos</div>;
};
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © Piotr Witek

---

**[Start Learning →](./docs/how-to-use.md)**