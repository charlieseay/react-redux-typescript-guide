# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-purple.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and real-world patterns.

## 📖 About This Guide

This guide provides battle-tested patterns and best practices for building type-safe React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing one, you'll find practical examples and solutions to common challenges.

### Why Use This Guide?

- ✅ **Type Safety**: Catch errors at compile-time, not runtime
- ✅ **Best Practices**: Learn patterns used in production applications
- ✅ **Reduced Boilerplate**: Leverage TypeScript's inference to write less code
- ✅ **Real-World Examples**: Copy-paste ready code for common scenarios
- ✅ **Up-to-Date**: Maintained with the latest versions and patterns

👉 **[Read the Motivation](docs/motivation.md)** to understand the problems this guide solves.

## 🚀 Getting Started

### Quick Start

New to React + Redux + TypeScript? Start here:

1. Read **[How to Use This Guide](docs/how-to-use.md)** to navigate effectively
2. Follow the **Getting Started** section to set up your project
3. Explore the **React Types Cheatsheet** for component typing
4. Check out **Redux Types Cheatsheet** for state management patterns
5. Browse **Recipes** for complete examples

### Prerequisites

Basic knowledge of:
- JavaScript/ES6+
- React fundamentals (components, props, state)
- Redux concepts (actions, reducers, store)
- TypeScript basics (types, interfaces, generics)

## 📚 Table of Contents

### Core Concepts

- **React Types Cheatsheet**
  - Function Components
  - Class Components
  - Props and State
  - Events and Handlers
  - Hooks (useState, useEffect, useContext, etc.)
  - Refs and DOM

- **Redux Types Cheatsheet**
  - Actions and Action Creators
  - Reducers
  - Store Configuration
  - Connected Components
  - Selectors
  - Middleware

### Advanced Topics

- **Advanced Types**
  - Utility Types
  - Mapped Types
  - Conditional Types
  - Type Guards
  - Generic Components

- **Recipes**
  - Async Actions with Thunks
  - Form Handling
  - Routing with React Router
  - Testing Components and Reducers
  - Performance Optimization

### Practical Guides

- **Migration Guide**
  - Converting JavaScript to TypeScript
  - Incremental Adoption
  - Common Pitfalls

- **Configuration**
  - TypeScript Config
  - Webpack Setup
  - ESLint and Prettier

## 💡 Quick Examples

### Typed Function Component

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => (
  <div>
    <h1>{name}</h1>
    {age && <p>Age: {age}</p>}
  </div>
);
```

### Typed Redux Action

```typescript
interface AddTodoAction {
  type: 'ADD_TODO';
  payload: {
    id: string;
    text: string;
  };
}

const addTodo = (text: string): AddTodoAction => ({
  type: 'ADD_TODO',
  payload: {
    id: Date.now().toString(),
    text,
  },
});
```

### Typed Reducer

```typescript
type TodoState = {
  todos: Array<{ id: string; text: string; completed: boolean }>;
};

type TodoAction = AddTodoAction | ToggleTodoAction | RemoveTodoAction;

const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { ...action.payload, completed: false }],
      };
    // ... other cases
    default:
      return state;
  }
};
```

## 🤝 Contributing

Contributions are welcome! This guide improves with community input.

### Ways to Contribute

- 🐛 Report bugs or outdated patterns
- 💡 Suggest new topics or improvements
- 📝 Fix typos or improve documentation
- 🔧 Add new examples or recipes
- ⭐ Star the repository to show support

### Contribution Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

Please read **[How to Use This Guide](docs/how-to-use.md)** for detailed contribution guidelines.

## 📖 Additional Resources

### Official Documentation

- [React Documentation](https://reactjs.org/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/) - Recommended for new projects

### Related Guides

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- [Redux Style Guide](https://redux.js.org/style-guide/style-guide)

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors who have helped improve this guide and to the React, Redux, and TypeScript communities for their excellent tools and documentation.

---

**[⬆ Back to Top](#react-redux-typescript-guide)**

Made with ❤️ for the TypeScript community