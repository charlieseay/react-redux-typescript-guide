# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the community](https://img.shields.io/badge/Join%20the%20community-blue.svg)](https://github.com/piotrwitek/react-redux-typescript-guide/discussions)

> **A comprehensive guide to static typing in React & Redux using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Getting Started](#getting-started)
- [React](#react)
- [Redux](#redux)
- [Advanced](#advanced)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. While each technology has excellent documentation individually, combining them effectively requires understanding their interactions and best practices.

**Key Benefits:**

- 🎯 **Type Safety**: Catch errors at compile time across your entire application
- 📚 **Practical Examples**: Production-ready code samples you can use immediately
- 🚀 **Progressive Learning**: Organized from basic to advanced topics
- 🔄 **Up-to-Date**: Regular updates reflecting the latest features and recommendations
- 👥 **Community-Driven**: Built with contributions from developers using these technologies daily

### Who Should Use This Guide?

- **Beginners**: Learn best practices from the start
- **Intermediate Developers**: Migrate from JavaScript to TypeScript
- **Advanced Users**: Discover advanced patterns and optimizations
- **Teams**: Establish coding standards for React/Redux/TypeScript projects

[**Read the full motivation →**](docs/motivation.md)

## How to Use This Guide

### Quick Start

This guide is organized to help you find information quickly:

**For Beginners:**
1. Start with Getting Started
2. Read through React basics
3. Move to Redux fundamentals
4. Practice with examples
5. Explore Recipes for common use cases

**For Experienced Developers:**
1. Jump to specific topics using the table of contents
2. Focus on Advanced patterns
3. Use Recipes as a quick reference

**As a Reference:**
- Use search (Ctrl/Cmd + F) for quick lookups
- Navigate via table of contents
- Copy and adapt code examples

### Code Examples

All examples are:
- ✅ Production-ready and tested
- ✅ Fully typed with TypeScript
- ✅ Following current best practices
- ✅ Ready to copy into your project

[**Read the complete usage guide →**](docs/how-to-use.md)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React and Redux
- Familiarity with TypeScript basics (helpful but not required)

### Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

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
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

## React

### Component Patterns
### Hooks
### Props and State
### Event Handlers

## Redux

### Actions
### Reducers
### Store Configuration
### Selectors
### Async Actions

## Advanced

### Type Inference
### Performance Optimization
### Complex Patterns

## Recipes

### Common Use Cases
### Testing Patterns
### Migration Strategies

## Contributing

We welcome contributions! Whether you've found a better pattern, want to add examples, or fix typos, your help is appreciated.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## Community

- 💬 [Discussions](https://github.com/piotrwitek/react-redux-typescript-guide/discussions) - Ask questions and share ideas
- 🐛 [Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues) - Report bugs or request features
- ⭐ Star this repository to show your support

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Consider:
- ⭐ Starring the repository
- 🐦 Sharing it on social media
- 💝 [Sponsoring the project](https://github.com/sponsors/piotrwitek)

**Made with ❤️ by the community**
