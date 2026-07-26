# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 About This Guide

This guide provides a comprehensive collection of patterns, best practices, and examples for building type-safe React applications with Redux and TypeScript. Whether you're just starting out or looking to improve your existing codebase, this guide offers practical solutions for real-world development.

### 🎯 [Read the Motivation](docs/motivation.md)

Learn why this guide exists, what problems it solves, and how it can help you build better applications.

### 📚 [How to Use This Guide](docs/how-to-use.md)

Find the best way to navigate and use this guide based on your experience level and needs.

## ✨ Key Features

- **Type-Safe Patterns**: End-to-end type safety from actions to components
- **Production-Ready**: Battle-tested patterns used in real applications
- **Modern Practices**: Up-to-date with current versions and best practices
- **Progressive Learning**: Organized from basic to advanced topics
- **Copy-Paste Ready**: Code snippets you can use directly

## 🚀 Quick Start

### For Beginners

1. Read the [Motivation](docs/motivation.md) to understand the benefits
2. Check [How to Use This Guide](docs/how-to-use.md) for learning paths
3. Start with basic examples and work your way up

### For Experienced Developers

1. Jump to specific sections using the table of contents below
2. Use as a reference for patterns and type definitions
3. Adapt examples to your project's needs

## 📋 Table of Contents

### Getting Started

- [Motivation](docs/motivation.md) - Why use this guide?
- [How to Use](docs/how-to-use.md) - Navigation and learning paths
- Installation & Setup
- Project Configuration

### React with TypeScript

- Function Components
- Class Components
- Props and State
- Hooks
- Event Handlers
- Context API
- Higher-Order Components
- Render Props

### Redux with TypeScript

- Store Configuration
- Actions and Action Creators
- Reducers
- Selectors
- Middleware
- Async Actions (Thunks, Sagas)
- Redux Toolkit

### Integration

- Connecting React and Redux
- Typed Hooks (useSelector, useDispatch)
- Container Components
- Type-Safe Connect

### Advanced Topics

- Advanced Types
- Utility Types
- Generic Components
- Performance Optimization
- Testing
- Migration Strategies

### Tools and Configuration

- TypeScript Configuration
- ESLint and Prettier
- Webpack and Build Tools
- Development Workflow

## 💡 Example

Here's a quick taste of what you'll find in this guide:

```typescript
// Type-safe action creators
const addTodo = (text: string) => ({
  type: 'ADD_TODO' as const,
  payload: { text, id: Date.now() }
});

// Inferred action types
type TodoAction = ReturnType<typeof addTodo>;

// Type-safe reducer
const todoReducer = (state: Todo[] = [], action: TodoAction): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
};

// Type-safe component
const TodoList: React.FC<{ todos: Todo[] }> = ({ todos }) => (
  <ul>
    {todos.map(todo => (
      <li key={todo.id}>{todo.text}</li>
    ))}
  </ul>
);
```

## 🤝 Contributing

Contributions are welcome! This guide improves through community input.

- **Found an issue?** Open a bug report
- **Have a better pattern?** Submit a pull request
- **Questions?** Start a discussion

Please read our contributing guidelines before submitting.

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🌟 Support

If this guide helped you, please consider:

- Starring the repository ⭐
- Sharing it with others
- Contributing improvements

## 📞 Community

- [Gitter Chat](https://gitter.im/react-redux-typescript-guide/Lobby)
- [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- [GitHub Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)

---

**[⬆ back to top](#-table-of-contents)**
