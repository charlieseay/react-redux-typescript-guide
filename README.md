# React & Redux in TypeScript - Complete Guide

> A comprehensive guide to using React and Redux with TypeScript, featuring best practices, patterns, and real-world examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [**Motivation & How to Use**](docs/motivation.md) - Why this guide exists and how to get the most out of it
  - [Motivation](docs/motivation.md) - Understanding the challenges and solutions
  - [How to Use This Guide](docs/how-to-use.md) - Navigation and learning paths

### React & TypeScript
- React Type Definitions Cheatsheet
- Component Patterns
- Hooks
- Event Handling
- Context API

### Redux & TypeScript
- Redux Type Definitions Cheatsheet
- Actions
- Reducers
- Store Configuration
- Selectors
- Middleware

### Advanced Topics
- Performance Optimization
- Testing
- Migration Strategies

### Recipes
- Common Patterns
- Real-world Examples
- Troubleshooting

## 🚀 Quick Start

New to this guide? Start here:

1. **[Read the Motivation](docs/motivation.md)** - Understand why this guide exists
2. **[Learn How to Use This Guide](docs/how-to-use.md)** - Get oriented and find your learning path
3. **Pick your starting point** based on your experience level

### Installation

```bash
npm install react react-redux redux
npm install --save-dev typescript @types/react @types/react-redux
```

### Basic Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Define your component with TypeScript
const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
```

## 📚 Documentation Sections

### Getting Started
- [Motivation](docs/motivation.md) - Why use this guide?
- [How to Use](docs/how-to-use.md) - Navigation and learning strategies

### Core Concepts
- React Components with TypeScript
- Redux State Management
- Hooks and Modern Patterns
- Type Safety Best Practices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🌟 Support

If you find this guide helpful, please consider:
- Starring the repository ⭐
- Sharing it with others
- Contributing improvements

---

**Ready to get started?** [Read the Motivation →](docs/motivation.md)