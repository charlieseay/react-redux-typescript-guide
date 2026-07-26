# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

## 📚 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

This guide exists to help developers effectively combine React, Redux, and TypeScript to build type-safe, scalable applications. While each technology is powerful on its own, integrating them can be challenging without proper guidance.

**Key Benefits:**

- ✅ **End-to-end Type Safety**: Catch errors at compile time, not runtime
- ✅ **Better Developer Experience**: Enhanced IDE autocomplete and refactoring
- ✅ **Reduced Boilerplate**: Modern patterns that minimize repetitive code
- ✅ **Production-Ready**: Patterns tested in real-world applications
- ✅ **Best Practices**: Community-vetted approaches and conventions

**Who is this for?**

- React developers learning TypeScript
- TypeScript developers learning React/Redux
- Teams establishing coding standards
- Anyone building type-safe React applications

[📖 Read full motivation →](./docs/motivation.md)

## 📖 How to Use This Guide

### Quick Start

1. **Prerequisites**: Basic knowledge of JavaScript, React, Redux, and TypeScript
2. **Choose Your Path**: Beginner, Intermediate, or Advanced
3. **Follow Examples**: All code is production-ready and can be copied directly
4. **Practice**: Build real applications using the patterns

### Guide Structure

```
├── React Component Types
│   ├── Functional Components
│   ├── Class Components
│   └── Component Props
├── React Hooks
│   ├── useState
│   ├── useEffect
│   ├── useContext
│   └── Custom Hooks
├── Redux Integration
│   ├── Actions
│   ├── Reducers
│   ├── Store
│   └── Connected Components
├── Advanced Patterns
│   ├── HOCs
│   ├── Render Props
│   ├── Generic Components
│   └── Performance Optimization
└── Recipes
    ├── Forms
    ├── Routing
    ├── API Integration
    └── Testing
```

### Code Conventions

All examples follow these conventions:

```typescript
// ✅ Recommended pattern
interface Props {
  name: string;
  age: number;
}

const Component: React.FC<Props> = ({ name, age }) => {
  return <div>{name} is {age} years old</div>;
};

// ❌ Avoid this
const Component = (props: any) => {
  return <div>{props.name} is {props.age} years old</div>;
};
```

[📖 Read complete usage guide →](./docs/how-to-use.md)

## 🚀 Getting Started

### Installation

```bash
# Create a new React TypeScript project
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install @reduxjs/toolkit react-redux
```

### Basic Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Define component props
interface CounterProps {
  initialValue?: number;
}

// Type-safe component
const Counter: React.FC<CounterProps> = ({ initialValue = 0 }) => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
```

### TypeScript Configuration

Recommended `tsconfig.json`:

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
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

## 📚 Documentation

### Core Concepts

- [Motivation](./docs/motivation.md) - Why this guide exists
- [How to Use](./docs/how-to-use.md) - Getting the most from this guide
- React Types - Typing React components and hooks
- Redux Types - Type-safe Redux patterns
- Advanced Patterns - Complex scenarios and optimizations

### Quick Links

- **Beginner**: Start with React component typing basics
- **Intermediate**: Explore Redux integration patterns
- **Advanced**: Master generic components and utilities
- **Recipes**: Find solutions to common problems

## 🤝 Contributing

Contributions are welcome! This guide is community-driven and improves with your help.

### Ways to Contribute

- 🐛 Report bugs or issues
- 💡 Suggest new patterns or improvements
- 📝 Improve documentation
- ✨ Add new examples
- 🔧 Fix typos or errors

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

**Code Standards:**

- Use TypeScript strict mode
- Include type annotations
- Add comments for complex code
- Follow existing code style
- Test examples before submitting

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors who have helped make this guide better!

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- **Discussions**: [GitHub Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)
- **Twitter**: [@piotrek_witek](https://twitter.com/piotrek_witek)

---

**Star ⭐ this repository if you find it helpful!**

Made with ❤️ by the community
