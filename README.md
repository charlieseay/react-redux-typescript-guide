# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to using React, Redux, and TypeScript together**

This guide provides practical examples and best practices for building type-safe React applications with Redux and TypeScript.

## 📚 Documentation

- **[Motivation](./docs/motivation.md)** - Why this guide exists and what problems it solves
- **[How to Use This Guide](./docs/how-to-use.md)** - Navigation tips and learning paths

## 🎯 What's Inside

This guide covers:

- Type-safe Redux patterns (actions, reducers, store)
- React component typing with Redux integration
- Modern hooks-based patterns
- Advanced TypeScript techniques
- Testing strategies
- Real-world examples

## 🚀 Quick Start

### Prerequisites

- Node.js 14+
- Basic knowledge of React, Redux, and TypeScript
- Familiarity with ES6+ JavaScript

### Installation

```bash
npm install react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### Your First Type-Safe Component

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';

const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
    </div>
  );
};

export default Counter;
```

## 📖 Table of Contents

### Basics
- [Project Setup](./docs/setup.md)
- [Type Definitions](./docs/types.md)
- [Actions](./docs/actions.md)
- [Reducers](./docs/reducers.md)
- [Store Configuration](./docs/store.md)

### React Integration
- [Component Typing](./docs/components.md)
- [Hooks (useSelector, useDispatch)](./docs/hooks.md)
- [Connected Components](./docs/connect.md)

### Advanced
- [Async Actions & Thunks](./docs/async.md)
- [Selectors](./docs/selectors.md)
- [Middleware](./docs/middleware.md)
- [Testing](./docs/testing.md)

## 💡 Key Features

- ✅ **Type Safety**: Catch errors at compile time
- ✅ **IntelliSense**: Full IDE autocomplete support
- ✅ **Modern Patterns**: Using latest React and Redux features
- ✅ **Production Ready**: Battle-tested patterns
- ✅ **Well Documented**: Clear examples and explanations

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors who have helped make this guide better!

## 📞 Support

- 💬 [Gitter Chat](https://gitter.im/react-redux-typescript-guide/Lobby)
- 🐛 [Issue Tracker](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- ⭐ Star this repo if you find it helpful!

## 🔗 Related Resources

- [React Documentation](https://reactjs.org/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [React Redux Documentation](https://react-redux.js.org/)

---

**[Read the Motivation](./docs/motivation.md)** | **[Learn How to Use This Guide](./docs/how-to-use.md)**
