# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.5+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4+-764abc.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Guide Sections](#guide-sections)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

**Why this guide exists and what problems it solves**

Combining React, Redux, and TypeScript can be challenging. While each technology is well-documented individually, integrating them effectively requires understanding patterns that aren't always obvious.

This guide provides:

- ✅ **Type-safe Redux patterns** that leverage TypeScript's full potential
- ✅ **Production-ready examples** you can use immediately
- ✅ **Best practices** aligned with community standards
- ✅ **Progressive learning** from basics to advanced patterns

### The Challenge

- Redux's dynamic nature can make TypeScript typing complex
- Balancing type safety with code maintainability
- Keeping up with evolving patterns and best practices
- Maintaining developer productivity while adding type safety

### What You'll Gain

- 🎯 **Confidence**: Full type safety and IDE support
- 🚀 **Productivity**: Better autocomplete and refactoring
- 🛡️ **Reliability**: Catch errors at compile-time
- 📚 **Knowledge**: Modern patterns for React-Redux-TypeScript

**[Read more about the motivation →](docs/motivation.md)**

## 📚 How to Use This Guide

**Navigate this guide effectively based on your experience level**

### For Beginners

1. Start with the basics section
2. Follow examples in order
3. Try implementing patterns in a small project
4. Refer back when building real applications

### For Experienced Developers

1. Jump to specific sections you need
2. Use as a reference for implementation
3. Review advanced patterns for optimization
4. Adapt examples to your project's needs

### For Teams

1. Review together to establish conventions
2. Use examples as templates for code reviews
3. Bookmark patterns as team standards
4. Contribute improvements back to the guide

**[Read the complete usage guide →](docs/how-to-use.md)**

## 📦 Installation

```bash
# Using npm
npm install react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux

# Using yarn
yarn add react react-dom redux react-redux
yarn add --dev typescript @types/react @types/react-dom @types/react-redux

# Using pnpm
pnpm add react react-dom redux react-redux
pnpm add -D typescript @types/react @types/react-dom @types/react-redux
```

### Recommended: Redux Toolkit

```bash
npm install @reduxjs/toolkit react-redux
```

Redux Toolkit includes TypeScript definitions and simplifies Redux logic.

## 🚀 Quick Start

```typescript
// store.ts
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

```typescript
// hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

```typescript
// Component.tsx
import { useAppSelector, useAppDispatch } from './hooks';

function MyComponent() {
  const dispatch = useAppDispatch();
  const value = useAppSelector((state) => state.myValue);
  
  return <div>{value}</div>;
}
```

## 📖 Guide Sections

### Basics
- Type-safe action creators
- Typing reducers
- Typing the store
- Connected components
- Using hooks with TypeScript

### Intermediate
- Advanced action patterns
- Reducer composition
- Middleware typing
- Selector patterns
- Testing strategies

### Advanced
- Generic components
- Performance optimization
- Complex state shapes
- Migration strategies
- Advanced patterns

### Recipes
- Async actions with thunks
- Form handling
- Normalized state
- Real-world examples
- Common pitfalls and solutions

## 🤝 Contributing

Contributions are welcome! This guide improves through community input.

### Ways to Contribute

- 🐛 **Report bugs**: Open an issue for errors or outdated content
- 💡 **Suggest improvements**: Share better patterns or approaches
- 📝 **Add examples**: Contribute new recipes or use cases
- 🌍 **Translate**: Help make this guide accessible in other languages
- ⭐ **Star the repo**: Show your support and help others discover it

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

Please ensure:
- Code examples are tested and working
- TypeScript compiles without errors
- Examples follow the guide's style and conventions
- Documentation is clear and concise

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their invaluable work and insights.

---

**Found this guide helpful? [Star it on GitHub](https://github.com/piotrwitek/react-redux-typescript-guide) ⭐**
