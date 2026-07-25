# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-764abc.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

## 📖 Table of Contents

- [Motivation & How to Use](#motivation--how-to-use)
- [Installation](#installation)
- [React Components](#react-components)
- [Redux Patterns](#redux-patterns)
- [Hooks](#hooks)
- [Advanced Patterns](#advanced-patterns)
- [Examples](#examples)
- [Contributing](#contributing)

## 🎯 Motivation & How to Use

### Why This Guide?

Combining React, Redux, and TypeScript provides powerful type safety but can be challenging. This guide offers:

- **Type-safe patterns** that scale in production
- **Practical examples** you can use immediately
- **Best practices** from real-world applications
- **Progressive learning** from basics to advanced concepts

**[📚 Read Full Motivation →](docs/motivation.md)**

### How to Use This Guide

This guide is structured for different learning paths:

- **Beginners**: Start from the top and work through sequentially
- **Experienced Developers**: Jump to specific sections as reference
- **Teams**: Use as a foundation for coding standards

**[📘 Complete Usage Guide →](docs/how-to-use.md)**

### Quick Start

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Explore examples
cd react-redux-typescript-guide/examples
npm install
npm start
```

## 📦 Installation

```bash
npm install --save react redux react-redux
npm install --save-dev @types/react @types/react-redux typescript
```

## ⚛️ React Components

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

### With Hooks

```typescript
import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchUsers().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};
```

## 🔄 Redux Patterns

### Actions

```typescript
// Action Types
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO',
  DELETE_TODO = 'DELETE_TODO'
}

// Action Interfaces
interface AddTodoAction {
  type: ActionTypes.ADD_TODO;
  payload: { id: number; text: string };
}

interface ToggleTodoAction {
  type: ActionTypes.TOGGLE_TODO;
  payload: { id: number };
}

interface DeleteTodoAction {
  type: ActionTypes.DELETE_TODO;
  payload: { id: number };
}

// Union Type
type TodoAction = AddTodoAction | ToggleTodoAction | DeleteTodoAction;

// Action Creators
export const addTodo = (id: number, text: string): AddTodoAction => ({
  type: ActionTypes.ADD_TODO,
  payload: { id, text }
});

export const toggleTodo = (id: number): ToggleTodoAction => ({
  type: ActionTypes.TOGGLE_TODO,
  payload: { id }
});

export const deleteTodo = (id: number): DeleteTodoAction => ({
  type: ActionTypes.DELETE_TODO,
  payload: { id }
});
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

const todoReducer = (state = initialState, action: TodoAction): TodoState => {
  switch (action.type) {
    case ActionTypes.ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, { ...action.payload, completed: false }]
      };
    case ActionTypes.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    case ActionTypes.DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload.id)
      };
    default:
      return state;
  }
};

export default todoReducer;
```

### Store

```typescript
import { createStore, combineReducers } from 'redux';
import todoReducer from './reducers/todoReducer';

const rootReducer = combineReducers({
  todos: todoReducer
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(rootReducer);

export default store;
```

## 🪝 Hooks

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Using in Components

```typescript
import React from 'react';
import { useAppSelector, useAppDispatch } from './hooks';
import { addTodo, toggleTodo } from './actions';

const TodoApp: React.FC = () => {
  const todos = useAppSelector(state => state.todos.todos);
  const dispatch = useAppDispatch();

  const handleAddTodo = (text: string) => {
    const id = Date.now();
    dispatch(addTodo(id, text));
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

export default TodoApp;
```

## 🚀 Advanced Patterns

For advanced patterns including:
- Generic components
- Higher-order components with TypeScript
- Render props patterns
- Advanced Redux patterns
- Performance optimization

Please refer to the detailed sections in the guide.

## 📚 Examples

Check the `/examples` directory for complete working examples:

- Basic Todo App
- Async Actions with Thunk
- Form Handling
- Routing with React Router
- Testing Patterns

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

- Code of Conduct
- Development process
- Submitting pull requests
- Reporting issues

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities.

---

**[📚 Read Full Motivation](docs/motivation.md)** | **[📘 How to Use This Guide](docs/how-to-use.md)**

Made with ❤️ by the community