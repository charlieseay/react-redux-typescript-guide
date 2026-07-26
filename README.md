# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation & Setup](#installation--setup)
- [React Components](#react-components)
- [Redux](#redux)
- [Hooks](#hooks)
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Contributing](#contributing)

## 🎯 Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript. It addresses common challenges and provides best practices for building type-safe applications.

**Key Benefits:**
- ✅ Type Safety: Catch errors at compile-time
- ✅ Better Developer Experience: Improved autocomplete and refactoring
- ✅ Scalability: Build maintainable codebases
- ✅ Modern Patterns: Current best practices
- ✅ Reduced Bugs: Eliminate entire classes of bugs

**[Read full motivation →](docs/motivation.md)**

## 📚 How to Use This Guide

This guide is designed for developers at all levels:

### Quick Start Paths

**For Beginners:**
```
Installation → TypeScript Basics → React Basics → Redux Basics → Simple Project
```

**For Experienced Developers:**
```
Jump to specific sections → Use as reference → Check recipes for common patterns
```

**[Read complete usage guide →](docs/how-to-use.md)**

### Learning Resources

- 📖 **[Motivation](docs/motivation.md)**: Understand why this guide exists and what problems it solves
- 📖 **[How to Use](docs/how-to-use.md)**: Detailed instructions on navigating and learning from this guide
- 💡 **Code Examples**: All examples are production-ready and copy-paste friendly
- 🔍 **Quick Reference**: Use the table of contents to find specific patterns

## Installation & Setup

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

## React Components

### Functional Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const MyComponent: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default MyComponent;
```

## Redux

### Actions

```typescript
interface AddTodoAction {
  type: 'ADD_TODO';
  payload: { id: string; text: string };
}

const addTodo = (text: string): AddTodoAction => ({
  type: 'ADD_TODO',
  payload: { id: Date.now().toString(), text }
});
```

### Reducers

```typescript
interface State {
  todos: Array<{ id: string; text: string }>;
}

const initialState: State = {
  todos: []
};

const reducer = (state = initialState, action: AddTodoAction): State => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload]
      };
    default:
      return state;
  }
};
```

## Hooks

### useState

```typescript
const [count, setCount] = useState<number>(0);
```

### useSelector

```typescript
import { useSelector } from 'react-redux';

interface RootState {
  todos: Array<{ id: string; text: string }>;
}

const todos = useSelector((state: RootState) => state.todos);
```

## Advanced Patterns

- Higher-Order Components (HOCs)
- Render Props
- Custom Hooks
- Type Guards
- Utility Types

## Recipes

- Async Actions with Redux Thunk
- Form Handling
- API Integration
- Testing Components
- Performance Optimization

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**
