# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **"This guide is a living compendium documenting the most important patterns and recipes on how to use React (and its Ecosystem) in a functional style using TypeScript. It will help you make your code completely type-safe while focusing on inferring the types from implementation so there is less noise coming from excessive type annotations and it's easier to write and maintain correct types in the long run."**

[![NPM Downloads](https://img.shields.io/npm/dm/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)
[![NPM Version](https://img.shields.io/npm/v/typesafe-actions.svg)](https://www.npmjs.com/package/typesafe-actions)

## 📖 Table of Contents

### Getting Started
- **[Motivation](docs/MOTIVATION.md)** - Why use this guide? What problems does it solve?
- **[How to Use This Guide](docs/HOW_TO_USE.md)** - Best practices for navigating and applying this guide
- [Installation](#installation)
- [Project Setup](#project-setup)

### React Types
- [Function Components](docs/markdown/react-types.md#function-components)
- [Class Components](docs/markdown/react-types.md#class-components)
- [Generic Components](docs/markdown/react-types.md#generic-components)
- [Render Props](docs/markdown/react-types.md#render-props)
- [Higher-Order Components](docs/markdown/react-types.md#higher-order-components)
- [Context](docs/markdown/react-types.md#context)
- [Hooks](docs/markdown/react-types.md#hooks)

### Redux Types
- [Store Configuration](docs/markdown/redux-types.md#store-configuration)
- [Action Creators](docs/markdown/redux-types.md#action-creators)
- [Reducers](docs/markdown/redux-types.md#reducers)
- [Selectors](docs/markdown/redux-types.md#selectors)
- [Connect](docs/markdown/redux-types.md#connect)
- [Async Flow](docs/markdown/redux-types.md#async-flow)

### Advanced
- [TypeScript Tips & Tricks](docs/markdown/tips-and-tricks.md)
- [Migration Guide](docs/markdown/migration-guide.md)
- [Recipes](docs/markdown/recipes.md)

### Resources
- [Complementary Libraries](docs/markdown/complementary-libraries.md)
- [Contribution Guide](CONTRIBUTING.md)
- [FAQ](docs/markdown/faq.md)

---

## 🎯 Motivation

The combination of React, Redux, and TypeScript provides a powerful foundation for building scalable, maintainable applications. However, getting these technologies to work together effectively requires understanding specific patterns and best practices.

**This guide helps you:**
- ✅ Write type-safe React components and Redux logic
- ✅ Leverage TypeScript's type inference to reduce boilerplate
- ✅ Avoid common pitfalls and anti-patterns
- ✅ Improve code quality and developer experience
- ✅ Build production-ready applications with confidence

[Read more about the motivation →](docs/MOTIVATION.md)

## 📚 How to Use This Guide

This guide is designed to be both a learning resource and a reference manual:

- **Beginners**: Start from the beginning and work through sequentially
- **Experienced developers**: Jump to specific sections as needed
- **Teams**: Use as a foundation for establishing conventions

[Read the complete usage guide →](docs/HOW_TO_USE.md)

## Installation

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

For Redux Toolkit (recommended):
```bash
npm install --save @reduxjs/toolkit react-redux
```

## Project Setup

### TypeScript Configuration

Create a `tsconfig.json` file in your project root:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) to learn about our development process, how to propose bugfixes and improvements, and how to build and test your changes.

## License

MIT License

Copyright (c) 2017-present Piotr Witek

## Acknowledgements

Thanks to all contributors who have helped make this guide a valuable resource for the community.

---

**[⬆ back to top](#-table-of-contents)**
