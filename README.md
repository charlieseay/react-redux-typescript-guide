# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [Guide Sections](#guide-sections)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

Combining React, Redux, and TypeScript provides a powerful development experience with type safety, better tooling, and improved maintainability. However, getting these technologies to work together effectively requires understanding specific patterns and best practices.

**This guide helps you:**

- ✅ Write type-safe React components and Redux logic
- ✅ Reduce boilerplate while maintaining type safety
- ✅ Leverage TypeScript's inference for better DX
- ✅ Follow modern best practices and patterns
- ✅ Migrate existing codebases to TypeScript

**[Read more about the motivation →](docs/motivation.md)**

## 📚 How to Use This Guide

This guide is designed to be both a learning resource and a practical reference.

### For Beginners

Start with the fundamentals and work through sections sequentially. Each section builds on previous concepts.

### For Experienced Developers

Jump to specific sections or use the recipes for quick solutions to common problems.

### For Teams

Use this guide to establish coding standards and share knowledge across your team.

**[Read the complete usage guide →](docs/how-to-use.md)**

## 🚀 Getting Started

### Prerequisites

- Basic JavaScript/ES6+ knowledge
- Familiarity with React (components, hooks, props)
- Understanding of Redux concepts (actions, reducers, store)
- Basic TypeScript knowledge

### Installation

```bash
# Using npm
npm install react react-dom redux react-redux typescript
npm install --save-dev @types/react @types/react-dom @types/react-redux

# Using yarn
yarn add react react-dom redux react-redux typescript
yarn add --dev @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` in your project root:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "module": "ESNext",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true
  },
  "include": ["src"]
}
```

## 📋 Guide Sections

### 1. Fundamentals

Learn the basics of typing React and Redux:

- Basic component typing
- Props and state
- Event handlers
- Simple Redux patterns

### 2. React Patterns

Master React with TypeScript:

- Functional components
- Hooks (useState, useEffect, useContext, useReducer, etc.)
- Props patterns (children, render props, etc.)
- Event handling
- Refs and forwarding refs
- Context API

### 3. Redux Patterns

Implement type-safe Redux:

- Actions and action creators
- Reducers with discriminated unions
- Store configuration
- Selectors
- Middleware
- Redux Toolkit integration

### 4. Advanced Patterns

Explore complex scenarios:

- Higher-order components (HOCs)
- Generic components
- Utility types
- Type guards
- Performance optimization
- Code splitting with types

### 5. Recipes

Practical solutions for common tasks:

- Form handling
- Async actions
- Normalized state
- Testing strategies
- Migration strategies
- Common pitfalls and solutions

## 🤝 Contributing

Contributions are welcome! This guide improves with community input.

### How to Contribute

1. **Report Issues**: Found a bug or error? [Open an issue](../../issues)
2. **Suggest Improvements**: Have ideas? Share them in issues
3. **Submit PRs**: 
   - Fork the repository
   - Create a feature branch
   - Make your changes
   - Submit a pull request

### Contribution Guidelines

- Ensure code examples are tested and working
- Follow existing formatting and style
- Add explanations for complex patterns
- Update table of contents if adding new sections
- Be respectful and constructive

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## 🌟 Support

If this guide helped you, please:

- ⭐ Star the repository
- 🐦 Share it with others
- 🤝 Contribute improvements
- 💬 Provide feedback

## 📞 Connect

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Ready to start?** Check out [How to Use This Guide](docs/how-to-use.md) and begin your journey to type-safe React and Redux development! 🚀
