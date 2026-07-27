# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📚 Table of Contents

- [Motivation & How to Use](#motivation--how-to-use)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Recipes](#recipes)
- [Ecosystem](#ecosystem)
- [FAQ](#faq)
- [Contributing](#contributing)

---

## Motivation & How to Use

### Why This Guide?

This guide provides a comprehensive resource for developers working with **React**, **Redux**, and **TypeScript** together. It offers:

- ✅ **Type Safety**: Catch errors at compile time with TypeScript
- 📖 **Best Practices**: Industry-standard patterns and conventions
- 🎯 **Practical Examples**: Production-ready code you can use immediately
- 🔄 **Up-to-date**: Regularly updated with the latest ecosystem changes
- 🚀 **Performance**: Optimized patterns for scalable applications

**Perfect for:**
- Teams establishing consistent TypeScript patterns
- Developers migrating from JavaScript to TypeScript
- Anyone seeking type-safe React/Redux patterns

### How to Use This Guide

#### Quick Start

1. **New to the stack?** Read sequentially from top to bottom
2. **Experienced developer?** Jump to specific sections using the table of contents
3. **Need a specific pattern?** Use the search function or browse recipes

#### Learning Path

```
Basics → Intermediate → Advanced → Recipes
  ↓          ↓             ↓          ↓
Types    Components    Patterns   Real-world
         + Redux                  Examples
```

#### Code Examples

All examples are:
- ✨ **Copy-paste ready**: Use directly in your projects
- 🧪 **Tested**: Verified to work with latest versions
- 📝 **Documented**: Clear explanations and use cases

**For detailed information:**
- 📖 [Read the full motivation](docs/MOTIVATION.md)
- 📘 [Complete usage guide](docs/HOW_TO_USE.md)

---

## Installation

### Prerequisites

```bash
node --version  # >= 14.x
npm --version   # >= 6.x
```

### Dependencies

```bash
# Core dependencies
npm install react react-dom redux react-redux

# TypeScript and type definitions
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create or update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "module": "ESNext",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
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
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => (
  <div>{name} is {age} years old</div>
);
```

### Hooks

```typescript
const [state, setState] = React.useState<string>('');
const ref = React.useRef<HTMLDivElement>(null);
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

---

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const ADD_TODO = 'ADD_TODO' as const;

// Action creators
const addTodo = (text: string) => ({
  type: ADD_TODO,
  payload: text
});

// Action type inference
type TodoAction = ReturnType<typeof addTodo>;
```

### Reducers

```typescript
interface State {
  todos: string[];
}

const initialState: State = {
  todos: []
};

const reducer = (state = initialState, action: TodoAction): State => {
  switch (action.type) {
    case ADD_TODO:
      return { ...state, todos: [...state.todos, action.payload] };
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore } from 'redux';

const store = createStore(reducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Connected Components

```typescript
import { useSelector, useDispatch } from 'react-redux';

const MyComponent: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <button onClick={() => dispatch(addTodo('New todo'))}>
      Add Todo
    </button>
  );
};
```

---

## Recipes

- Type-safe action creators
- Async actions with Redux Thunk
- Selectors with Reselect
- Custom hooks for Redux
- Testing strategies
- Performance optimization

---

## Ecosystem

### Recommended Libraries

- **Redux Toolkit**: Official recommended approach for Redux
- **React Router**: Type-safe routing
- **Formik**: Form management with TypeScript
- **React Query**: Data fetching and caching

---

## FAQ

**Q: Should I use React.FC?**  
A: It's optional. Modern practice often prefers explicit typing.

**Q: How do I type Redux Thunk?**  
A: See the async actions recipe section.

**Q: What about Redux Toolkit?**  
A: Highly recommended! It includes TypeScript support out of the box.

---

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## Support

If this guide helped you, please:
- ⭐ Star the repository
- 🐦 Share on social media
- 💬 Join our [Gitter chat](https://gitter.im/react-redux-typescript-guide/Lobby)

---

**[⬆ back to top](#table-of-contents)**
