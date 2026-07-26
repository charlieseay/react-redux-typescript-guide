# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
  - [Why This Guide?](#why-this-guide)
  - [How to Use](#how-to-use)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Recipes](#recipes)
- [Contributors](#contributors)

---

## Motivation & How to Use This Guide

### Why This Guide?

This guide is designed to help developers effectively use **TypeScript** with **React** and **Redux** in a type-safe manner. As applications grow in complexity, maintaining type safety becomes crucial for:

- ✅ **Preventing Runtime Errors**: Catch type-related bugs at compile time rather than in production
- ✅ **Better Developer Experience**: Enhanced IDE autocomplete, intellisense, and refactoring capabilities
- ✅ **Self-Documenting Code**: Types serve as inline documentation for components and functions
- ✅ **Easier Refactoring**: Confidently refactor code knowing the compiler will catch breaking changes
- ✅ **Team Collaboration**: Clear contracts between different parts of the application

**Who is this guide for?**
- Developers transitioning from JavaScript to TypeScript in React/Redux projects
- Teams looking to establish TypeScript best practices and patterns
- Intermediate to advanced developers seeking type-safe Redux patterns
- Anyone wanting to leverage TypeScript's full potential in React applications

📚 **[Read the full motivation →](docs/motivation.md)**

### How to Use

This guide is organized into sections that build upon each other:

1. **Basics** - Fundamental TypeScript patterns for React
2. **Components** - Typing React components (functional, class, HOCs)
3. **Redux** - Type-safe Redux patterns (actions, reducers, store)
4. **Hooks** - Using React Hooks with TypeScript
5. **Advanced** - Complex patterns and edge cases

**For Beginners**: Read sections sequentially and try examples in your project

**For Experienced Developers**: Jump to specific sections as needed and use as a reference

**Quick Start:**
```bash
# New project with TypeScript
npx create-react-app my-app --template typescript

# Add Redux
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

📚 **[Read the complete usage guide →](docs/how-to-use.md)**

---

## Installation

### Prerequisites
- Node.js (>= 14.x)
- npm or yarn
- Basic understanding of React, Redux, and TypeScript

### TypeScript Setup

```bash
npm install --save typescript @types/node @types/react @types/react-dom
```

### Redux with TypeScript

```bash
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### tsconfig.json

Recommended TypeScript configuration:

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
import { FC, ReactNode } from 'react';

// Basic Props
interface Props {
  name: string;
  age: number;
}

const User: FC<Props> = ({ name, age }) => (
  <div>{name} is {age} years old</div>
);

// With Children
interface ContainerProps {
  children: ReactNode;
  title: string;
}

const Container: FC<ContainerProps> = ({ children, title }) => (
  <div>
    <h1>{title}</h1>
    {children}
  </div>
);
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

// useState with type inference
const [count, setCount] = useState(0);

// useState with explicit type
const [user, setUser] = useState<User | null>(null);

// useEffect
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, [dependencies]);
```

### Event Handlers

```typescript
import { ChangeEvent, FormEvent, MouseEvent } from 'react';

const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
  console.log('Clicked');
};
```

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action Types
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO',
}

// Action Interfaces
interface AddTodoAction {
  type: ActionTypes.ADD_TODO;
  payload: { id: string; text: string };
}

interface ToggleTodoAction {
  type: ActionTypes.TOGGLE_TODO;
  payload: { id: string };
}

// Union Type
type TodoAction = AddTodoAction | ToggleTodoAction;

// Action Creators
const addTodo = (id: string, text: string): AddTodoAction => ({
  type: ActionTypes.ADD_TODO,
  payload: { id, text },
});
```

### Reducers

```typescript
interface TodoState {
  todos: Array<{ id: string; text: string; completed: boolean }>;
}

const initialState: TodoState = {
  todos: [],
};

const todoReducer = (state = initialState, action: TodoAction): TodoState => {
  switch (action.type) {
    case ActionTypes.ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, { ...action.payload, completed: false }],
      };
    case ActionTypes.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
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
import { createStore } from 'redux';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

const store = createStore(todoReducer);

// Typed Hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

---

## Recipes

### Connected Component

```typescript
import { connect } from 'react-redux';
import { RootState, AppDispatch } from './store';

interface OwnProps {
  id: string;
}

interface StateProps {
  todo: Todo | undefined;
}

interface DispatchProps {
  toggleTodo: (id: string) => void;
}

type Props = OwnProps & StateProps & DispatchProps;

const TodoItem: FC<Props> = ({ todo, toggleTodo }) => {
  if (!todo) return null;
  return (
    <div onClick={() => toggleTodo(todo.id)}>
      {todo.text} - {todo.completed ? 'Done' : 'Pending'}
    </div>
  );
};

const mapStateToProps = (state: RootState, ownProps: OwnProps): StateProps => ({
  todo: state.todos.find(t => t.id === ownProps.id),
});

const mapDispatchToProps = (dispatch: AppDispatch): DispatchProps => ({
  toggleTodo: (id: string) => dispatch(toggleTodo(id)),
});

export default connect(mapStateToProps, mapDispatchToProps)(TodoItem);
```

---

## Contributors

Thanks to all contributors who have helped make this guide better!

---

## License

MIT License

---

**[⬆ back to top](#react-redux-typescript-guide)**
