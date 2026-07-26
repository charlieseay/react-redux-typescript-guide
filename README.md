# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with type-safe patterns and best practices.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [Patterns](#patterns)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide provides battle-tested patterns for using React, Redux, and TypeScript together. While each technology has excellent documentation, combining them effectively requires understanding their integration points.

**Why use this guide?**

- ✅ **Type Safety**: Catch errors at compile-time, not runtime
- ✅ **Better DX**: Enhanced IDE support with autocomplete and refactoring
- ✅ **Production Ready**: Patterns used in real-world applications
- ✅ **Best Practices**: Community-driven recommendations
- ✅ **Minimal Boilerplate**: Pragmatic approaches that reduce repetitive code

[Read more about the motivation →](./docs/motivation.md)

## 📚 How to Use This Guide

This guide is organized progressively from basic to advanced topics:

### For Beginners
1. Start with Getting Started
2. Work through Basic Patterns
3. Try examples in your project

### For Experienced Developers
1. Jump to specific patterns you need
2. Reference Best Practices for standards
3. Explore Advanced Patterns for optimization

### For Teams
1. Review Best Practices together
2. Establish coding standards
3. Use as reference during code reviews

[Read the complete usage guide →](./docs/how-to-use.md)

## 🚀 Getting Started

### Prerequisites

- Basic knowledge of React (components, props, state, hooks)
- Understanding of Redux fundamentals (actions, reducers, store)
- Familiarity with TypeScript basics (types, interfaces, generics)

### Installation

```bash
npm install react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### Quick Example

```typescript
import { createStore } from 'redux';
import { Provider, useSelector, useDispatch } from 'react-redux';

// Define state type
interface RootState {
  count: number;
}

// Define action types
type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' };

// Create type-safe reducer
const reducer = (state: RootState = { count: 0 }, action: Action): RootState => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const store = createStore(reducer);

// Type-safe component
const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
};

const App: React.FC = () => (
  <Provider store={store}>
    <Counter />
  </Provider>
);
```

## 📋 Patterns

Explore type-safe patterns for common scenarios:

- **Actions**: Type-safe action creators and action types
- **Reducers**: Strongly typed reducers with discriminated unions
- **Components**: Connected components with proper typing
- **Selectors**: Memoized selectors with type inference
- **Async Actions**: Typing thunks and async middleware
- **Hooks**: Type-safe custom hooks for Redux

## 🎯 Best Practices

- **Project Structure**: Organize code for scalability
- **Testing**: Write type-safe tests for Redux code
- **Performance**: Optimization techniques with TypeScript
- **Common Pitfalls**: Avoid typical mistakes

## 🤝 Contributing

Contributions are welcome! This guide is community-driven and improves with your input.

### How to Contribute

1. **Report Issues**: Found something unclear? [Open an issue](../../issues)
2. **Suggest Improvements**: Have a better pattern? Share it!
3. **Submit PRs**: Add examples, fix typos, improve explanations
4. **Share Feedback**: Let us know what's helpful or missing

### Contribution Guidelines

- Ensure code examples are production-ready
- Include type annotations for clarity
- Add comments explaining complex patterns
- Follow existing formatting conventions
- Test examples before submitting

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🌟 Support

If you find this guide helpful:

- ⭐ Star the repository
- 🐦 Share on social media
- 💬 Spread the word in your community
- ☕ [Buy me a coffee](https://www.buymeacoffee.com/piotrwitek)

## 📞 Connect

- **GitHub**: [@piotrwitek](https://github.com/piotrwitek)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Made with ❤️ by the React + Redux + TypeScript community**
