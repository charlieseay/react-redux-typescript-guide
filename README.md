# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together effectively.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

## 📖 About This Guide

This guide provides practical patterns and best practices for building type-safe React applications with Redux and TypeScript. Whether you're starting a new project or migrating an existing one, you'll find production-ready examples and solutions to common challenges.

### 🎯 [Why Use This Guide?](docs/motivation.md)

Learn about the motivation behind this guide and how it helps you build better React applications.

### 📚 [How to Use This Guide](docs/how-to-use.md)

Get started quickly with our comprehensive usage guide, including navigation tips, code examples, and setup instructions.

## Table of Contents

- [Motivation](docs/motivation.md) - Why this guide exists and who should use it
- [How to Use](docs/how-to-use.md) - Getting started and making the most of this guide
- **React Types** - Type definitions for React components and hooks
- **Redux Types** - Type-safe Redux patterns and utilities
- **Connected Components** - Connecting React components to Redux
- **Hooks** - Using Redux hooks with TypeScript
- **Advanced Patterns** - Complex scenarios and solutions
- **Best Practices** - Recommended approaches and anti-patterns

## Quick Start

### Installation

```bash
npm install react react-dom redux react-redux @reduxjs/toolkit
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### Basic Example

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import React from 'react';

// Define your store
const store = configureStore({
  reducer: {
    // your reducers
  },
});

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Use in your app
function App() {
  return (
    <Provider store={store}>
      {/* Your components */}
    </Provider>
  );
}
```

## Key Features

✅ **Type-Safe Patterns** - Catch errors at compile-time

✅ **Modern Approaches** - Using latest React and Redux features

✅ **Production-Ready** - Battle-tested patterns from real applications

✅ **Comprehensive Examples** - From basic to advanced use cases

✅ **Best Practices** - Industry-standard approaches

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Resources

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## Support

If you find this guide helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting issues
- 💡 Suggesting improvements
- 🔄 Sharing with others

---

**Ready to get started?** Check out the [How to Use](docs/how-to-use.md) guide!
