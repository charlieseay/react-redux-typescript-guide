# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-purple.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Patterns](#advanced-patterns)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- **Type-safe patterns** for React and Redux
- **Production-ready code** examples
- **Best practices** from real-world applications
- **Progressive learning** from basics to advanced topics

**[Read the full motivation →](./docs/motivation.md)**

### Why This Guide?

- ✅ **Comprehensive**: Covers all aspects of React + Redux + TypeScript
- ✅ **Practical**: Real-world examples you can use immediately
- ✅ **Up-to-date**: Maintained with latest versions and best practices
- ✅ **Community-driven**: Incorporating feedback from developers worldwide

## 📚 How to Use This Guide

This guide is designed for both beginners and experienced developers.

### For Beginners

1. Start with the [Motivation](./docs/motivation.md)
2. Follow the guide sequentially
3. Try examples in your own projects
4. Refer back as needed

### For Experienced Developers

1. Jump to specific topics using the table of contents
2. Use as a reference for patterns
3. Explore advanced sections
4. Contribute your own patterns

**[Read the complete usage guide →](./docs/how-to-use.md)**

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Basic knowledge of React
- Basic knowledge of TypeScript
- Understanding of Redux concepts (optional but helpful)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Navigate to the project
cd react-redux-typescript-guide

# Install dependencies
npm install

# Run examples
npm start
```

### Create a New Project

```bash
# Using Create React App with TypeScript template
npx create-react-app my-app --template typescript

# Install Redux dependencies
cd my-app
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

## 📦 React Types

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default UserProfile;
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

const useUser = (userId: number) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading };
};
```

## 🔄 Redux Types

### Actions

```typescript
// Action types
const ADD_TODO = 'ADD_TODO' as const;
const TOGGLE_TODO = 'TOGGLE_TODO' as const;

// Action creators
export const addTodo = (text: string) => ({
  type: ADD_TODO,
  payload: { text }
});

export const toggleTodo = (id: number) => ({
  type: TOGGLE_TODO,
  payload: { id }
});

// Action types union
type TodoAction = 
  | ReturnType<typeof addTodo>
  | ReturnType<typeof toggleTodo>;
```

### Reducers

```typescript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: []
};

const todoReducer = (
  state = initialState,
  action: TodoAction
): TodoState => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload.text,
          completed: false
        }]
      };
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    default:
      return state;
  }
};
```

## 🎓 Advanced Patterns

- Generic Components
- Custom Hooks with TypeScript
- Higher-Order Components
- Render Props
- Context API with TypeScript
- Redux Toolkit patterns

## 💡 Best Practices

1. **Use type inference** when possible
2. **Avoid `any` type** - use `unknown` if type is truly unknown
3. **Leverage utility types** - `Partial`, `Pick`, `Omit`, etc.
4. **Keep types close to usage** - colocate types with components
5. **Use strict mode** - enable strict TypeScript compiler options

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines

- Follow existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- React team for amazing documentation
- Redux team for Redux Toolkit
- TypeScript team for excellent type system
- Community contributors

## 📞 Support

- 📫 [Open an issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 [Join discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- ⭐ Star this repository if you find it helpful!

---

**[Start Learning →](./docs/how-to-use.md)**
