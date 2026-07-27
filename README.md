# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation & How to Use](#motivation--how-to-use)
- [Installation](#installation)
- [Type Definitions](#type-definitions)
- [Redux Patterns](#redux-patterns)
- [React Integration](#react-integration)
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Contributing](#contributing)

## Motivation & How to Use

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides battle-tested patterns and best practices to help you build type-safe, maintainable applications.

**Key Benefits:**
- ✅ Catch errors at compile time, not runtime
- ✅ Enhanced IDE support with autocomplete and refactoring
- ✅ Self-documenting code with clear type contracts
- ✅ Scalable patterns for applications of any size

📚 **[Read the full motivation →](docs/motivation.md)**

### How to Use This Guide

This guide is designed for both beginners and experienced developers:

- **Beginners**: Follow the guide sequentially to learn progressively
- **Experienced**: Jump to specific sections as a reference
- **Teams**: Use as a style guide for consistent patterns

📚 **[Read the complete usage guide →](docs/how-to-use.md)**

### Prerequisites

Before starting, you should be familiar with:
- JavaScript (ES6+)
- React fundamentals
- TypeScript basics
- Redux concepts (recommended)

📚 **[See detailed prerequisites →](docs/how-to-use.md#prerequisites)**

## Installation

### Quick Start

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux
npm install --save-dev @types/react-redux

# Optional: Install Redux Toolkit (recommended)
npm install @reduxjs/toolkit
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "module": "commonjs",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## Type Definitions

### Action Types

```typescript
// Using string literal types
type ActionType = 'ADD_TODO' | 'REMOVE_TODO' | 'TOGGLE_TODO';

// Using enums
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  REMOVE_TODO = 'REMOVE_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO'
}
```

### State Types

```typescript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}
```

## Redux Patterns

### Action Creators

```typescript
interface AddTodoAction {
  type: 'ADD_TODO';
  payload: { text: string };
}

const addTodo = (text: string): AddTodoAction => ({
  type: 'ADD_TODO',
  payload: { text }
});
```

### Reducers

```typescript
type TodoAction = AddTodoAction | RemoveTodoAction | ToggleTodoAction;

const todoReducer = (
  state: TodoState = initialState,
  action: TodoAction
): TodoState => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.payload.text, completed: false }]
      };
    default:
      return state;
  }
};
```

## React Integration

### Using Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch();

  const handleAddTodo = (text: string) => {
    dispatch(addTodo(text));
  };

  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
};
```

## Advanced Patterns

### Async Actions with Thunks

```typescript
import { ThunkAction } from 'redux-thunk';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const fetchTodos = (): AppThunk => async (dispatch) => {
  const response = await fetch('/api/todos');
  const todos = await response.json();
  dispatch({ type: 'SET_TODOS', payload: todos });
};
```

## Recipes

- [Setting up Redux with TypeScript](docs/recipes/setup.md)
- [Type-safe action creators](docs/recipes/actions.md)
- [Connected components](docs/recipes/components.md)
- [Async operations](docs/recipes/async.md)
- [Testing](docs/recipes/testing.md)

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have questions?** [Open an issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues) or [join our chat](https://gitter.im/react-redux-typescript-guide/Lobby)