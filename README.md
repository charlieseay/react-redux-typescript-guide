# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together with type-safe patterns and best practices.

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

## 📚 Documentation

- **[Motivation](docs/motivation.md)** - Learn why this guide exists and how it can help you
- **[How to Use This Guide](docs/how-to-use.md)** - Get the most out of this guide with our usage recommendations

## 🎯 What This Guide Offers

This guide provides production-ready patterns for building type-safe React applications with Redux and TypeScript. You'll learn:

- ✅ Type-safe Redux patterns (actions, reducers, selectors)
- ✅ React component patterns with TypeScript
- ✅ Advanced TypeScript techniques
- ✅ Testing strategies
- ✅ Performance optimization
- ✅ Best practices from the community

## 🚀 Quick Start

### New to This Stack?

1. Read the [Motivation](docs/motivation.md) to understand why this guide exists
2. Check [How to Use This Guide](docs/how-to-use.md) for learning strategies
3. Start with the fundamentals below
4. Practice with the provided examples

### Already Experienced?

Jump directly to the sections you need:
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Tools and Ecosystem](#tools-and-ecosystem)

## 📖 Table of Contents

### Getting Started
- [Motivation](docs/motivation.md) - Why this guide exists and who it's for
- [How to Use This Guide](docs/how-to-use.md) - Strategies for getting the most value
- Installation and Setup
- Project Configuration
- TypeScript Configuration

### Fundamentals
- Basic Types
- React Component Patterns
- Redux Setup with TypeScript
- Actions and Action Creators
- Reducers
- Store Configuration

### Intermediate Patterns
- Connected Components
- Hooks (useSelector, useDispatch)
- Async Actions
- Selectors
- Middleware

### Advanced Patterns
- Advanced Component Patterns
- Type-Safe Action Creators
- Discriminated Unions
- Generic Components
- Performance Optimization

### Recipes
- Form Handling
- Routing
- API Integration
- Error Handling
- Testing

### Tools and Ecosystem
- Redux Toolkit
- Redux DevTools
- Type Generation
- Linting and Formatting

## 💡 Key Features

### Type Safety

All patterns in this guide prioritize type safety, helping you catch errors at compile-time:

```typescript
// Type-safe actions
type Action = 
  | { type: 'INCREMENT'; payload: number }
  | { type: 'DECREMENT'; payload: number };

// Type-safe reducer
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + action.payload };
    case 'DECREMENT':
      return { count: state.count - action.payload };
    default:
      return state;
  }
};
```

### Developer Experience

Get excellent IDE support with autocomplete and inline documentation:

- IntelliSense for all Redux actions
- Type checking for component props
- Automatic refactoring support
- Inline error detection

### Production Ready

All examples are production-ready and follow industry best practices:

- Error handling
- Performance optimization
- Scalable patterns
- Maintainable code structure

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

### How to Contribute

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🌟 Support

If you find this guide helpful, please:
- ⭐ Star the repository
- 🐛 Report issues
- 💡 Suggest improvements
- 📢 Share with others

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their continuous support and feedback.

---

**Ready to get started?** Check out the [Motivation](docs/motivation.md) and [How to Use This Guide](docs/how-to-use.md) to begin your journey! 🚀
