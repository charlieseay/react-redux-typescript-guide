# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and practical examples.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-4.0+-764abc.svg)](https://redux.js.org/)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Guide Sections](#guide-sections)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

Combining React, Redux, and TypeScript provides powerful type safety for modern web applications, but it comes with challenges:

- **Type Safety Across Layers**: Ensuring types flow correctly from Redux store through React components
- **Reducing Boilerplate**: Maintaining type safety without excessive code
- **Best Practices**: Understanding recommended patterns for these technologies together
- **Practical Examples**: Finding production-ready code you can use immediately

### What This Guide Offers

✨ **Type-Safe Patterns** - Proven approaches for typing Redux and React together

📚 **Progressive Learning** - From basic to advanced patterns

🔧 **Production-Ready** - Code you can use directly in your applications

🎓 **Best Practices** - Community-approved patterns and techniques

### Who Should Use This Guide?

- Developers building React/Redux applications with TypeScript
- Teams migrating JavaScript codebases to TypeScript
- Anyone wanting to maximize type safety in their React applications

[**Read more about our motivation →**](docs/motivation.md)

## 📘 How to Use This Guide

### Quick Start

1. **Prerequisites**: Familiarity with React, Redux, and TypeScript basics
2. **Navigate**: Browse sections from basic to advanced
3. **Apply**: Copy and adapt examples to your project
4. **Verify**: Ensure type safety with TypeScript compiler

### Guide Structure

Each section includes:
- Type definitions and interfaces
- Complete implementation examples
- Explanations of why patterns work
- Alternative approaches and trade-offs

### Best Practices

✅ Start with simple patterns and add complexity as needed

✅ Let TypeScript infer types when possible

✅ Be explicit with types for public APIs

❌ Avoid using `any` type

❌ Don't ignore TypeScript errors

[**Read the complete usage guide →**](docs/how-to-use.md)

## 🚀 Installation

### Required Dependencies

```bash
# Core dependencies
npm install react redux react-redux

# TypeScript and type definitions
npm install --save-dev typescript @types/react @types/react-redux
```

### TypeScript Configuration

Create or update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

## 📚 Guide Sections

### React Types
- Functional Components
- Class Components
- Hooks (useState, useEffect, useContext, etc.)
- Props and DefaultProps
- Events and Event Handlers
- Refs and ForwardRef

### Redux Types
- Actions and Action Creators
- Reducers
- Store Configuration
- Selectors
- Middleware
- Redux Toolkit Patterns

### React-Redux Integration
- Connected Components
- useSelector and useDispatch Hooks
- Typed Hooks
- Container Patterns

### Advanced Patterns
- Discriminated Unions
- Mapped Types
- Utility Types
- Generic Components
- Higher-Order Components

### Testing
- Component Testing
- Redux Testing
- Type Testing

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Ways to Contribute

- **Report Issues**: Found a problem? Open an issue
- **Suggest Improvements**: Have ideas? Share them
- **Submit PRs**: Fix bugs or add examples
- **Improve Docs**: Help make explanations clearer

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Add or update examples as needed
5. Ensure TypeScript compiles without errors
6. Commit your changes (`git commit -am 'Add new pattern'`)
7. Push to the branch (`git push origin feature/improvement`)
8. Open a Pull Request

### Code Style

- Use TypeScript strict mode
- Follow existing code formatting
- Add comments for complex patterns
- Include practical examples

## 📄 License

MIT License - feel free to use this guide in your projects.

## 🙏 Acknowledgments

Thanks to the React, Redux, and TypeScript communities for their excellent documentation and tools.

---

**Found this guide helpful?** Star the repository and share it with others!

**Have questions?** Open an issue and we'll help you out.

**Want to contribute?** Check out our [contribution guidelines](#contributing).
