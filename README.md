# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-purple.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [React Patterns](#react-patterns)
- [Redux Patterns](#redux-patterns)
- [Advanced Patterns](#advanced-patterns)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide exists to help developers effectively combine React, Redux, and TypeScript in production applications. While each technology has excellent documentation, using them together requires understanding their interactions and best practices.

### Why This Guide?

- **Type Safety**: Learn patterns that maximize compile-time safety
- **Practical Examples**: Real-world code you can use immediately
- **Best Practices**: Battle-tested patterns from production applications
- **Modern Approaches**: Up-to-date with the latest versions and recommendations
- **Progressive Learning**: From basic to advanced patterns

### Who Should Use This?

- 🌱 **Beginners**: New to TypeScript or Redux who want to learn the right way
- 📈 **Intermediate Developers**: Looking to improve typing patterns and reduce boilerplate
- 👥 **Teams**: Seeking consistent patterns and conventions
- 🔄 **Migrators**: Converting JavaScript React/Redux apps to TypeScript

**[Read more about the motivation →](docs/motivation.md)**

## 📚 How to Use This Guide

### For Beginners

1. **Read Sequentially**: Start from the beginning and work through each section
2. **Try Examples**: Copy and run code examples in your own project
3. **Build Along**: Create a small application while following the guide
4. **Reference Back**: Bookmark sections you'll need frequently

### For Experienced Developers

1. **Jump to Topics**: Use the table of contents to find specific patterns
2. **Compare Approaches**: Review different solutions for the same problem
3. **Adopt Patterns**: Integrate patterns into your existing codebase
4. **Contribute**: Share your own patterns and improvements

**[Read the complete usage guide →](docs/how-to-use.md)**

## 🚀 Getting Started

### Prerequisites

Before diving in, you should have:

- Basic knowledge of JavaScript/ES6+
- Familiarity with React fundamentals
- Understanding of Redux concepts
- Basic TypeScript knowledge

### Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### Quick Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from './store';

interface Props {
  title: string;
}

const Counter: React.FC<Props> = ({ title }) => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
```

## 🎨 React Patterns

- Function Components
- Hooks (useState, useEffect, useContext, etc.)
- Props and State Typing
- Event Handlers
- Refs
- Higher-Order Components
- Render Props
- Context API

## 🔄 Redux Patterns

- Actions and Action Creators
- Reducers
- Store Configuration
- Selectors
- Middleware
- Async Actions (Thunks)
- Redux Toolkit

## 🚀 Advanced Patterns

- Generic Components
- Discriminated Unions
- Type Guards
- Utility Types
- Advanced Redux Patterns
- Performance Optimization

## ✨ Best Practices

- Code Organization
- Testing Strategies
- Performance Tips
- Common Pitfalls
- Migration Strategies

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Issues**: Found a bug or outdated pattern? Open an issue
2. **Suggest Improvements**: Have ideas for better patterns? Share them
3. **Submit PRs**: Fix errors, add examples, or improve documentation
4. **Share Feedback**: Let us know what's helpful or what's missing

### Development

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Install dependencies
cd react-redux-typescript-guide
npm install

# Make your changes and submit a PR
```

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🌟 Support

If you find this guide helpful, please:

- ⭐ Star this repository
- 🐦 Share it on social media
- 📝 Write about it in your blog
- 💬 Recommend it to your colleagues

## 📞 Connect

- **Issues**: [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- **Discussions**: [GitHub Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Happy coding with React, Redux, and TypeScript!** 🚀
