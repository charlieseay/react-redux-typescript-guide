# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-764abc.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Examples](#examples)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

**Why this guide exists and why you should use it:**

Combining React, Redux, and TypeScript provides powerful type safety and developer experience, but it comes with challenges. This guide helps you:

- ✅ Write type-safe React components and Redux code
- ✅ Reduce boilerplate while maintaining type safety
- ✅ Follow modern best practices and patterns
- ✅ Improve code maintainability and refactoring confidence
- ✅ Leverage full IDE support with autocomplete and type checking

**[Read the full motivation →](docs/motivation.md)**

### Key Benefits

- **Catch Errors Early**: TypeScript identifies issues at compile-time
- **Better Refactoring**: Confidently refactor with type checking
- **Enhanced Documentation**: Types serve as inline documentation
- **Improved Developer Experience**: Superior autocomplete and IntelliSense
- **Scalable Codebases**: Easier to maintain large applications

## 📖 How to Use This Guide

**Get the most out of this guide:**

This guide is designed for developers at all levels:

### For Beginners
- Start with the [Introduction](docs/introduction.md)
- Follow sections sequentially
- Try examples in your own projects

### For Experienced Developers
- Jump to specific topics using the table of contents
- Focus on [Advanced Patterns](docs/advanced.md)
- Use as a reference guide

### For Teams
- Review [Motivation](docs/motivation.md) together
- Establish coding standards based on patterns
- Create internal documentation referencing this guide

**[Read the complete usage guide →](docs/how-to-use.md)**

## 🚀 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Create a New Project

```bash
# Create React app with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @types/react-redux

# Optional: Redux Toolkit (recommended)
npm install @reduxjs/toolkit
```

### Add to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

## ⚡ Quick Start

### Basic Example

```typescript
import React from 'react';
import { createStore } from 'redux';
import { Provider, useSelector, useDispatch } from 'react-redux';

// Define state type
interface AppState {
  count: number;
}

// Define action types
type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' };

// Create reducer with types
const reducer = (state: AppState = { count: 0 }, action: Action): AppState => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

// Create store
const store = createStore(reducer);

// Typed component
const Counter: React.FC = () => {
  const count = useSelector((state: AppState) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
};

// App with Provider
const App: React.FC = () => (
  <Provider store={store}>
    <Counter />
  </Provider>
);

export default App;
```

## 📚 Documentation

Comprehensive documentation covering all aspects:

- **[Motivation](docs/motivation.md)** - Why use this guide
- **[How to Use](docs/how-to-use.md)** - Getting the most from this guide
- **React Patterns** - Typing components, hooks, and props
- **Redux Patterns** - Typing actions, reducers, and store
- **Advanced Topics** - Complex patterns and optimizations
- **Recipes** - Common use cases and solutions
- **Migration Guide** - Moving from JavaScript to TypeScript

## 💡 Examples

Practical examples for common scenarios:

- Function Components with TypeScript
- Custom Hooks with proper typing
- Redux Toolkit usage
- Async actions with Redux Thunk
- Connected components
- Generic components
- Higher-Order Components (HOCs)
- Context API with TypeScript

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Ways to Contribute

- 🐛 **Report bugs** - Open an issue
- 💡 **Suggest features** - Share your ideas
- 📝 **Improve documentation** - Fix typos, clarify content
- 🔧 **Submit code** - Add examples, fix issues
- ⭐ **Star the repo** - Show your support

### Contribution Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines

- Follow existing code style
- Include type annotations
- Add tests for new features
- Update documentation
- Write clear commit messages

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their excellent work and documentation.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- **Discussions**: [GitHub Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Made with ❤️ for the TypeScript community**
