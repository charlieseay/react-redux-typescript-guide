# React & Redux in TypeScript - Complete Guide

**"This guide is a living compendium documenting the most important patterns and recipes on how to use React (and its Ecosystem) in a functional style using TypeScript."**

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
  - [Why This Guide?](#why-this-guide)
  - [How to Use](#how-to-use)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Configuration & Dev Tools](#configuration--dev-tools)
- [Recipes](#recipes)
- [Ecosystem](#ecosystem)
- [Tutorials & Articles](#tutorials--articles)
- [Contributors](#contributors)

---

## Motivation & How to Use This Guide

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. While each technology has excellent individual documentation, combining them effectively requires understanding their interactions and best practices.

**Key Benefits:**
- 🎯 **Type Safety**: Ensure type safety across React components, Redux actions, and reducers
- 📦 **Boilerplate Reduction**: Minimize repetitive code while maintaining type safety
- 🏆 **Best Practices**: Learn patterns that work well when these technologies are combined
- 🚀 **Production Ready**: All examples are production-ready and battle-tested
- 👥 **Team Collaboration**: Establish consistent patterns across development teams

**[Read Full Motivation →](docs/motivation.md)**

### How to Use

This guide serves as both a learning resource and a reference manual:

**For Beginners:**
1. Start with the [Motivation](docs/motivation.md) section
2. Follow the guide sequentially from basic to advanced topics
3. Practice with examples in your own projects

**For Experienced Developers:**
1. Use as a quick reference for specific patterns
2. Jump to relevant sections using the table of contents
3. Adopt patterns gradually in your existing codebase

**For Teams:**
1. Establish coding standards based on guide patterns
2. Use as onboarding material for new team members
3. Reference in code reviews and documentation

**[Read Complete Usage Guide →](docs/how-to-use.md)**

---

## React Types Cheatsheet

### Function Components

```typescript
// Basic function component
type AppProps = {
  message: string;
  count: number;
};

const App: React.FC<AppProps> = ({ message, count }) => {
  return (
    <div>
      {message} {count}
    </div>
  );
};
```

### Hooks

```typescript
// useState
const [count, setCount] = useState<number>(0);

// useReducer
type State = { count: number };
type Action = { type: 'increment' } | { type: 'decrement' };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });
```

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO',
}

// Action creators
interface AddTodoAction {
  type: ActionTypes.ADD_TODO;
  payload: { id: string; text: string };
}

interface ToggleTodoAction {
  type: ActionTypes.TOGGLE_TODO;
  payload: { id: string };
}

type TodoAction = AddTodoAction | ToggleTodoAction;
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

---

## Configuration & Dev Tools

### TypeScript Configuration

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

## Recipes

- [Component Patterns](docs/component-patterns.md)
- [Redux Patterns](docs/redux-patterns.md)
- [Async Actions](docs/async-actions.md)
- [Testing](docs/testing.md)

---

## Ecosystem

- **Redux Toolkit**: The official, recommended way to write Redux logic
- **React Router**: Declarative routing for React
- **Formik**: Build forms in React with TypeScript
- **React Query**: Data fetching and caching

---

## Tutorials & Articles

- [Official React TypeScript Documentation](https://react.dev/learn/typescript)
- [Redux TypeScript Quick Start](https://redux.js.org/tutorials/typescript-quick-start)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

---

## Contributors

Thank you to all the contributors who have helped make this guide better!

---

## License

MIT License

Copyright (c) 2017 Piotr Witek

---

**[⬆ back to top](#-table-of-contents)**