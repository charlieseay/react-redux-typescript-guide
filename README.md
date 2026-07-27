# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with type-safe patterns and best practices.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-16.8+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.x-764abc.svg)](https://redux.js.org/)

## 📚 About This Guide

This guide provides practical examples and patterns for building type-safe React applications with Redux and TypeScript. Whether you're just starting out or looking to improve your existing codebase, you'll find actionable advice and production-ready code samples.

### 🎯 [Read the Motivation](docs/motivation.md)
Learn why this guide exists and what problems it solves.

### 📖 [How to Use This Guide](docs/how-to-use.md)
Get the most out of this guide with our usage recommendations.

## Table of Contents

- [Motivation](docs/motivation.md) - Why use this guide?
- [How to Use](docs/how-to-use.md) - Getting started and navigation tips
- [Installation & Setup](#installation--setup)
- [React Types](#react-types)
  - [Function Components](#function-components)
  - [Class Components](#class-components)
  - [Hooks](#hooks)
- [Redux Types](#redux-types)
  - [Actions](#actions)
  - [Reducers](#reducers)
  - [Store](#store)
- [React-Redux](#react-redux)
  - [Connected Components](#connected-components)
  - [Hooks API](#hooks-api)
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Contributing](#contributing)

## Installation & Setup

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux and React-Redux
npm install redux react-redux

# Install type definitions
npm install --save-dev @types/react-redux
```

## Quick Start Example

```typescript
// store.ts
import { createStore } from 'redux';
import { Provider } from 'react-redux';

interface State {
  count: number;
}

const initialState: State = { count: 0 };

function reducer(state = initialState, action: any): State {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    default:
      return state;
  }
}

export const store = createStore(reducer);
```

## Contributing

Contributions are welcome! Please read our [contributing guidelines](CONTRIBUTING.md) before submitting a pull request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## Support

If you find this guide helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting issues
- 📝 Contributing improvements
- 💬 Sharing with others

---

**Made with ❤️ by the community**
