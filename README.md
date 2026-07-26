# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
  - [Why This Guide?](#why-this-guide)
  - [How to Use](#how-to-use)
- [Installation](#installation)
- [React](#react)
  - [Component Patterns](#component-patterns)
  - [Hooks](#hooks)
- [Redux](#redux)
  - [Actions](#actions)
  - [Reducers](#reducers)
  - [Store](#store)
  - [Connected Components](#connected-components)
- [Advanced](#advanced)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

---

## Motivation & How to Use This Guide

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. The combination of these technologies offers a powerful foundation for building scalable, maintainable, and type-safe applications.

**Key Benefits:**
- ✅ **End-to-end Type Safety**: From actions to reducers to components
- ✅ **Reduced Boilerplate**: Practical patterns that minimize repetitive code
- ✅ **Production-Ready**: Battle-tested patterns used in real applications
- ✅ **Excellent DX**: Enhanced IDE support, autocompletion, and refactoring

**Who Should Use This Guide?**
- Developers new to TypeScript with React and Redux
- Teams migrating existing applications to TypeScript
- Anyone seeking best practices for type-safe React/Redux apps

📚 **[Read the full motivation →](docs/motivation.md)**

### How to Use

This guide is organized progressively from basic to advanced concepts:

**For Beginners:**
1. Start with [Installation](#installation) and setup
2. Learn [Component Patterns](#component-patterns)
3. Progress to [Redux patterns](#redux)

**For Experienced Developers:**
- Jump to specific sections using the table of contents
- Check [Advanced](#advanced) patterns for complex scenarios
- Explore [Recipes](#recipes) for specific solutions

**Learning Path:**
- **Week 1**: Foundations (setup, basic typing)
- **Week 2**: Practical application (components, Redux)
- **Week 3**: Advanced concepts (complex patterns)
- **Week 4**: Best practices (testing, optimization)

📚 **[Read the complete usage guide →](docs/how-to-use.md)**

---

## Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Or add TypeScript to existing project
npm install --save typescript @types/node @types/react @types/react-dom

# Redux dependencies
npm install redux react-redux @types/react-redux

# Redux Toolkit (recommended)
npm install @reduxjs/toolkit
```

### TypeScript Configuration

**tsconfig.json:**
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

## React

### Component Patterns

#### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

// Using React.FC (includes children by default)
const Greeting: React.FC<Props> = ({ name, age }) => {
  return <div>Hello {name}, {age && `you are ${age} years old`}</div>;
};

// Or without React.FC (more explicit)
const Greeting = ({ name, age }: Props): JSX.Element => {
  return <div>Hello {name}, {age && `you are ${age} years old`}</div>;
};
```

### Hooks

#### useState

```typescript
import { useState } from 'react';

// Type inference
const [count, setCount] = useState(0); // inferred as number

// Explicit typing
const [user, setUser] = useState<User | null>(null);

// With initial value
interface User {
  name: string;
  email: string;
}

const [user, setUser] = useState<User>({
  name: 'John',
  email: 'john@example.com'
});
```

#### useEffect

```typescript
import { useEffect } from 'react';

useEffect(() => {
  // Effect logic
  const subscription = subscribeToData();
  
  // Cleanup
  return () => {
    subscription.unsubscribe();
  };
}, [dependencies]);
```

---

## Redux

### Actions

```typescript
// Action types
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO',
  DELETE_TODO = 'DELETE_TODO'
}

// Action interfaces
interface AddTodoAction {
  type: ActionTypes.ADD_TODO;
  payload: { id: string; text: string };
}

interface ToggleTodoAction {
  type: ActionTypes.TOGGLE_TODO;
  payload: { id: string };
}

// Union type for all actions
type TodoAction = AddTodoAction | ToggleTodoAction;

// Action creators
const addTodo = (id: string, text: string): AddTodoAction => ({
  type: ActionTypes.ADD_TODO,
  payload: { id, text }
});
```

### Reducers

```typescript
interface Todo {
  id: string;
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
    case ActionTypes.ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          { ...action.payload, completed: false }
        ]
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
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore } from 'redux';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';

const store = createStore(todoReducer);

// Infer types from store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Connected Components

```typescript
import { useAppSelector, useAppDispatch } from './store';

const TodoList: React.FC = () => {
  const todos = useAppSelector(state => state.todos);
  const dispatch = useAppDispatch();

  const handleToggle = (id: string) => {
    dispatch({ type: ActionTypes.TOGGLE_TODO, payload: { id } });
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} onClick={() => handleToggle(todo.id)}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
};
```

---

## Advanced

### Utility Types

```typescript
// Extract action types
type ActionType = TodoAction['type'];

// Extract payload type
type AddTodoPayload = Extract<TodoAction, { type: ActionTypes.ADD_TODO }>['payload'];

// Readonly state
type ReadonlyTodoState = Readonly<TodoState>;
```

---

## Recipes

Check out specific recipes for common scenarios:

- Async actions with Redux Thunk
- Form handling with TypeScript
- API integration patterns
- Testing strategies

---

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## Support

If you find this guide helpful, please:
- ⭐ Star the repository
- 🐛 Report issues
- 💡 Suggest improvements
- 🤝 Contribute patterns

**Happy coding with React, Redux, and TypeScript!** 🚀