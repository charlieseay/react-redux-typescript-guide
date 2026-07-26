# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> A comprehensive guide to static typing in React & Redux apps using TypeScript

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Contributing](#contributing)
- [License](#license)

## Motivation

### Why This Guide?

This guide aims to be a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses the common challenges and patterns that emerge when combining these three powerful technologies.

#### The Problem

When working with React and Redux in TypeScript, developers often face:

- **Type Safety Challenges**: Ensuring type safety across actions, reducers, and components
- **Boilerplate Complexity**: Managing the additional complexity that TypeScript adds to Redux patterns
- **Best Practices**: Understanding which patterns work best in a typed environment
- **Migration Path**: Moving existing JavaScript codebases to TypeScript

#### The Solution

This guide provides:

- **Practical Examples**: Real-world code samples that you can use immediately
- **Type-Safe Patterns**: Proven patterns for maintaining type safety throughout your application
- **Progressive Learning**: Content organized from basic to advanced topics
- **Community-Driven**: Best practices gathered from the TypeScript and React communities

#### Who Is This For?

- **React Developers** looking to add TypeScript to their projects
- **TypeScript Developers** wanting to learn React and Redux
- **Teams** seeking consistent patterns for their codebase
- **Anyone** interested in type-safe React development

#### Benefits

- **Type Safety**: Catch errors at compile-time rather than runtime
- **Better Developer Experience**: Improved IDE support with autocomplete and refactoring
- **Maintainability**: Self-documenting code that's easier to understand
- **Scalability**: Patterns that work well for both small and large applications

📖 **[Read the full motivation →](docs/motivation.md)**

## How to Use This Guide

### Quick Start

#### For Beginners

1. Start with the **Installation** section below
2. Work through the **React Types Cheatsheet** sequentially
3. Practice with the examples provided
4. Move to **Redux Types Cheatsheet** once comfortable
5. Explore advanced patterns as needed

#### For Experienced Developers

1. Jump directly to sections relevant to your needs
2. Use the cheatsheets as a quick reference
3. Check advanced patterns for complex scenarios

#### For Teams

1. Review the entire guide to establish team conventions
2. Use the patterns as coding standards
3. Reference during code reviews

### Guide Structure

This guide is organized into several sections:

- **Setup & Installation**: Project configuration and tooling
- **React Patterns**: Type-safe React components and hooks
- **Redux Patterns**: Type-safe actions, reducers, and store
- **Advanced Topics**: HOCs, render props, and complex patterns
- **Best Practices**: Testing, organization, and optimization

### Using the Examples

All code examples are:
- ✅ **Complete**: Ready to use in your projects
- ✅ **Tested**: Verified to work with specified versions
- ✅ **Annotated**: Include comments explaining key concepts

### Version Compatibility

- **React**: 16.8+ (Hooks support)
- **Redux**: 4.0+
- **TypeScript**: 3.5+
- **React-Redux**: 7.1+

📖 **[Read the complete usage guide →](docs/how-to-use.md)**

## Installation

### Prerequisites

```bash
node >= 12.0.0
npm >= 6.0.0
```

### Create a New Project

```bash
# Using Create React App with TypeScript template
npx create-react-app my-app --template typescript

cd my-app
```

### Install Dependencies

```bash
# Install Redux and React-Redux
npm install redux react-redux

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

## React Types Cheatsheet

*[Your existing React types content would go here]*

## Redux Types Cheatsheet

*[Your existing Redux types content would go here]*

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

- Code of Conduct
- Development process
- How to submit pull requests
- Coding standards

### Ways to Contribute

- 🐛 Report bugs and issues
- 💡 Suggest new features or improvements
- 📝 Improve documentation
- ✨ Submit pull requests

## Support

If you find this guide helpful:

- ⭐ Star this repository
- 🐦 Share it on social media
- 💬 Join the discussion on [Gitter](https://gitter.im/react-redux-typescript-guide/Lobby)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide useful? [Consider sponsoring the project](https://github.com/sponsors/piotrwitek)**
