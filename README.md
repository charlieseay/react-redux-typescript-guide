# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and real-world examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](./docs/motivation.md) - Why this guide exists and what problems it solves
- [How to Use This Guide](./docs/how-to-use.md) - Getting started and navigation tips
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Contributing](#contributing)

## 🎯 Motivation

Combining React, Redux, and TypeScript provides a powerful foundation for building scalable, maintainable applications. This guide helps you:

- Write type-safe React components and Redux logic
- Catch errors at compile-time instead of runtime
- Improve code quality and developer experience
- Learn best practices from real-world examples

**[Read the full motivation →](./docs/motivation.md)**

## 📚 How to Use This Guide

This guide is designed for developers at all levels:

- **Beginners**: Start with basics and progress through sections
- **Experienced**: Jump to specific topics using the table of contents
- **Teams**: Use as a reference for code reviews and standards

**[Read the complete usage guide →](./docs/how-to-use.md)**

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Install dependencies
cd react-redux-typescript-guide
npm install

# Explore examples
cd examples
npm start
```

## 📦 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Setup New Project

```bash
# Create React app with TypeScript template
npx create-react-app my-app --template typescript

# Install Redux dependencies
cd my-app
npm install redux react-redux @reduxjs/toolkit

# Install type definitions
npm install --save-dev @types/react-redux
```

## 🔧 React Types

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
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading };
};
```

## 🏪 Redux Types

### Actions

```typescript
import { Action } from 'redux';

// Action types
export const ADD_TODO = 'ADD_TODO';
export const TOGGLE_TODO = 'TOGGLE_TODO';

// Action interfaces
export interface AddTodoAction extends Action<typeof ADD_TODO> {
  payload: {
    id: number;
    text: string;
  };
}

export interface ToggleTodoAction extends Action<typeof TOGGLE_TODO> {
  payload: {
    id: number;
  };
}

// Union type for all actions
export type TodoAction = AddTodoAction | ToggleTodoAction;

// Action creators
export const addTodo = (id: number, text: string): AddTodoAction => ({
  type: ADD_TODO,
  payload: { id, text },
});

export const toggleTodo = (id: number): ToggleTodoAction => ({
  type: TOGGLE_TODO,
  payload: { id },
});
```

### Reducers

```typescript
import { TodoAction, ADD_TODO, TOGGLE_TODO } from './actions';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

export const todoReducer = (
  state = initialState,
  action: TodoAction
): TodoState => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: action.payload.id,
            text: action.payload.text,
            completed: false,
          },
        ],
      };
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore, combineReducers } from 'redux';
import { todoReducer } from './reducers';

const rootReducer = combineReducers({
  todos: todoReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = createStore(rootReducer);
```

### Connected Components

```typescript
import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import { RootState } from './store';
import { addTodo, toggleTodo } from './actions';

const mapState = (state: RootState) => ({
  todos: state.todos.todos,
});

const mapDispatch = {
  addTodo,
  toggleTodo,
};

const connector = connect(mapState, mapDispatch);

type PropsFromRedux = ConnectedProps<typeof connector>;

interface OwnProps {
  title: string;
}

type Props = PropsFromRedux & OwnProps;

const TodoList: React.FC<Props> = ({ todos, addTodo, toggleTodo, title }) => {
  return (
    <div>
      <h1>{title}</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            {todo.text} {todo.completed ? '✓' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default connector(TodoList);
```

## 🎓 Advanced Patterns

For advanced patterns, type utilities, and optimization techniques, see the [complete documentation](./docs/).

## 📝 Recipes

Common solutions to specific problems:

- Typing async actions with thunks
- Using Redux Toolkit with TypeScript
- Typing selectors with Reselect
- Testing typed components and reducers

## 🤝 Contributing

Contributions are welcome! Please read our [contributing guidelines](./CONTRIBUTING.md) and [code of conduct](./CODE_OF_CONDUCT.md).

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

- React team for amazing documentation
- Redux team for predictable state management
- TypeScript team for powerful type system
- Community contributors

## 📞 Support

- 📫 [Open an issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 💬 [Start a discussion](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- ⭐ Star this repository if you find it helpful!

---

**[⬆ back to top](#react-redux-typescript-guide)**
