# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-purple.svg)](https://redux.js.org/)

A comprehensive guide to using React, Redux, and TypeScript together with best practices, patterns, and real-world examples.

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide exists to help developers leverage the full power of TypeScript when building React and Redux applications. By combining these technologies, you get:

- **Type Safety** - Catch errors at compile time, not in production
- **Better Developer Experience** - IntelliSense, autocomplete, and refactoring support
- **Self-Documenting Code** - Types serve as inline documentation
- **Maintainability** - Easier to understand and modify code over time
- **Team Collaboration** - Clear contracts between components and modules

### Why This Guide?

While there are many resources for React, Redux, and TypeScript individually, this guide focuses on:

- **Practical patterns** that work in real-world applications
- **Reducing boilerplate** while maintaining type safety
- **Best practices** learned from production codebases
- **Common pitfalls** and how to avoid them
- **Migration strategies** from JavaScript to TypeScript

[Read more about the motivation →](docs/motivation.md)

## 📖 How to Use This Guide

### For Beginners

If you're new to React + Redux + TypeScript:

1. Start with the basics section
2. Follow the examples sequentially
3. Try implementing patterns in a small project
4. Refer back as you encounter new scenarios

### For Experienced Developers

If you're already familiar with the stack:

1. Use the table of contents to jump to relevant sections
2. Focus on advanced patterns and optimizations
3. Compare with your current practices
4. Contribute improvements based on your experience

### Quick Reference

Looking for something specific?

- **Typing components** → React Components section
- **Action creators** → Redux Actions section
- **Reducers** → Redux Reducers section
- **Hooks** → React Hooks section
- **Connect** → React Redux section

[Read the complete guide on how to use this resource →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

- Node.js 14.0 or higher
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Setting Up a New Project

```bash
# Create a new React app with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to your project
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### Adding to an Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with TypeScript support
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Initialize TypeScript configuration
npx tsc --init
```

## 🏁 Getting Started

### Basic Example

Here's a simple example to get you started:

```typescript
// types.ts
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface RootState {
  todos: Todo[];
}

// actions.ts
export const addTodo = (text: string) => ({
  type: 'ADD_TODO' as const,
  payload: { text }
});

export const toggleTodo = (id: number) => ({
  type: 'TOGGLE_TODO' as const,
  payload: { id }
});

export type TodoAction = 
  | ReturnType<typeof addTodo>
  | ReturnType<typeof toggleTodo>;

// reducer.ts
import { TodoAction } from './actions';
import { Todo } from './types';

const initialState: Todo[] = [];

export const todosReducer = (
  state = initialState,
  action: TodoAction
): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO':
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload.text,
          completed: false
        }
      ];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
};

// TodoList.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './types';
import { addTodo, toggleTodo } from './actions';

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch();

  const handleAdd = (text: string) => {
    dispatch(addTodo(text));
  };

  const handleToggle = (id: number) => {
    dispatch(toggleTodo(id));
  };

  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id} onClick={() => handleToggle(todo.id)}>
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
```

### Next Steps

1. Explore the guide sections for detailed patterns
2. Learn about advanced typing techniques
3. Discover performance optimization strategies
4. Study real-world examples

## 🤝 Contributing

Contributions are welcome and appreciated! Here's how you can help:

### Ways to Contribute

- **Report bugs** - Found an error? Open an issue
- **Suggest improvements** - Have ideas? Share them
- **Submit PRs** - Add examples, fix typos, improve explanations
- **Share feedback** - Let us know what's helpful

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

### Code Style

- Follow existing formatting and style
- Include working code examples
- Explain the "why" behind patterns
- Keep examples simple and focused
- Add tests if applicable

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- React team for an amazing library
- Redux team for predictable state management
- TypeScript team for bringing types to JavaScript
- All contributors who help improve this guide

## 📞 Support

- ⭐ Star this repository to show support
- 🐛 [Report issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 [Start a discussion](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- 🐦 Follow [@piotrek_witek](https://twitter.com/piotrek_witek) for updates

---

Made with ❤️ by the community
