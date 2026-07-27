# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Tools](#tools)
- [Recipes](#recipes)
- [Contributing](#contributing)

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. The combination of these technologies offers a powerful foundation for building scalable, maintainable, and type-safe web applications.

**Key Benefits:**
- 🛡️ **Type Safety**: Catch errors at compile time instead of runtime
- 🚀 **Developer Experience**: Excellent IDE autocomplete and IntelliSense
- 📚 **Self-Documenting**: Clear contracts through types
- 🔧 **Maintainability**: Easier refactoring and code understanding
- 👥 **Team Collaboration**: Better code reviews and onboarding

**What You'll Learn:**
- Practical, production-ready patterns
- Type-safe Redux integration
- Modern React hooks with TypeScript
- Best practices from real-world applications

[Read more about the motivation →](docs/motivation.md)

## How to Use This Guide

### Quick Start

**For Beginners:**
1. Start with the React section for component typing
2. Progress to Redux for state management patterns
3. Review Tools for development setup
4. Practice with provided examples

**For Experienced Developers:**
- Jump to specific sections as needed
- Use as a reference for patterns
- Check Advanced sections for optimization
- Review Recipes for specific solutions

**For Teams:**
- Review patterns together
- Establish team conventions
- Use examples as templates
- Adapt to your specific needs

### Code Conventions

```typescript
// ✅ Recommended approach
const goodExample = () => { /* ... */ };

// ❌ Avoid this pattern
const badExample = () => { /* ... */ };

// 💡 Additional tip or insight
const tipExample = () => { /* ... */ };
```

[Read the complete usage guide →](docs/how-to-use.md)

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript
npm install --save-dev @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` in your project root:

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
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

## React

### Component Types

```typescript
// Function Component
type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => (
  <div>{name} is {age} years old</div>
);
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
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });
```

## Redux

### Actions

```typescript
// Action Types
enum ActionTypes {
  ADD_TODO = 'ADD_TODO',
  TOGGLE_TODO = 'TOGGLE_TODO'
}

// Action Creators
interface AddTodoAction {
  type: ActionTypes.ADD_TODO;
  payload: { text: string };
}

const addTodo = (text: string): AddTodoAction => ({
  type: ActionTypes.ADD_TODO,
  payload: { text }
});
```

### Reducers

```typescript
type TodoState = {
  todos: Array<{ id: number; text: string; completed: boolean }>;
};

type TodoAction = AddTodoAction | ToggleTodoAction;

const todoReducer = (state: TodoState = { todos: [] }, action: TodoAction): TodoState => {
  switch (action.type) {
    case ActionTypes.ADD_TODO:
      return {
        todos: [...state.todos, { id: Date.now(), text: action.payload.text, completed: false }]
      };
    default:
      return state;
  }
};
```

### Connected Components

```typescript
import { connect, ConnectedProps } from 'react-redux';

type RootState = {
  todos: TodoState;
};

const mapState = (state: RootState) => ({
  todos: state.todos.todos
});

const mapDispatch = {
  addTodo
};

const connector = connect(mapState, mapDispatch);
type PropsFromRedux = ConnectedProps<typeof connector>;

type Props = PropsFromRedux & {
  // additional component props
};

const TodoList: React.FC<Props> = ({ todos, addTodo }) => (
  <div>
    {todos.map(todo => <div key={todo.id}>{todo.text}</div>)}
  </div>
);

export default connector(TodoList);
```

## Tools

### Recommended Setup

- **Editor**: VS Code with TypeScript support
- **Linting**: ESLint with TypeScript parser
- **Formatting**: Prettier
- **Type Checking**: `tsc --noEmit` in CI/CD

### Useful Packages

- `@types/react` - React type definitions
- `@types/react-dom` - ReactDOM type definitions
- `@types/react-redux` - React-Redux type definitions
- `redux-devtools-extension` - Redux DevTools integration

## Recipes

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
  dispatch({ type: 'FETCH_TODOS_SUCCESS', payload: todos });
};
```

### Custom Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { TypedUseSelectorHook } from 'react-redux';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines

- Ensure examples are production-ready
- Include type annotations explicitly
- Add comments explaining key concepts
- Follow existing code style
- Update documentation as needed

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️!**