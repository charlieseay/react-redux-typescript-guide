# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. While each technology has excellent documentation, understanding how they work together requires practical examples and battle-tested patterns.

**This guide provides:**

- ✅ **Type-safe patterns** for React components, Redux actions, and reducers
- ✅ **Real-world examples** you can use in production
- ✅ **Best practices** from experienced developers
- ✅ **Progressive learning** from basics to advanced techniques
- ✅ **Up-to-date content** following the latest ecosystem changes

**Benefits of using TypeScript:**

- 🛡️ **Catch errors early** with compile-time type checking
- 🚀 **Better developer experience** with autocomplete and IntelliSense
- 📚 **Self-documenting code** through explicit types
- 🔧 **Safer refactoring** with confidence
- 👥 **Improved collaboration** with clear contracts

**[Read the full motivation →](docs/MOTIVATION.md)**

## 📚 How to Use This Guide

### For Beginners

If you're new to TypeScript with React and Redux:

1. Start with the basics section
2. Follow examples in order
3. Build a small project alongside learning
4. Experiment with the code samples

### For Experienced Developers

If you're already familiar with these technologies:

1. Jump to specific sections you need
2. Use as a reference while coding
3. Explore advanced patterns and recipes
4. Contribute your own learnings

### Quick Reference

- 🔍 Use the table of contents to find specific patterns
- 📋 Copy examples directly into your project
- 💡 Read inline comments for explanations
- 🔗 Follow links to related sections

**[Read the complete usage guide →](docs/HOW_TO_USE.md)**

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React and Redux

### Setting Up a New Project

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Start development server
npm start
```

### Adding to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux types
npm install --save-dev @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

## 🎓 Getting Started

### Basic Example

```typescript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Define component props
interface Props {
  title: string;
}

// Type-safe component
const Counter: React.FC<Props> = ({ title }) => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'counter/increment' })}>
        Increment
      </button>
    </div>
  );
};

export default Counter;
```

### Learning Path

1. **Week 1**: Basic component typing and props
2. **Week 2**: Redux integration with TypeScript
3. **Week 3**: Advanced patterns and hooks
4. **Week 4**: Best practices and optimization

**[See detailed learning path →](docs/HOW_TO_USE.md#learning-path)**

## 🤝 Contributing

Contributions are welcome and appreciated!

### How to Contribute

1. **Report Issues**: Found a bug or have a suggestion? [Open an issue](../../issues)
2. **Improve Documentation**: Fix typos, clarify examples, add content
3. **Share Examples**: Contribute real-world patterns and recipes
4. **Review PRs**: Help review and improve pull requests

### Contribution Guidelines

- Follow existing code style and conventions
- Include clear examples with comments
- Test code samples before submitting
- Update table of contents if adding sections
- Be respectful and constructive

### Development

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/react-redux-typescript-guide.git

# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes and commit
git commit -m "Add: your feature description"

# Push and create a pull request
git push origin feature/your-feature-name
```

## 📄 License

MIT License - feel free to use this guide in your projects!

---

## 🌟 Support

If you find this guide helpful:

- ⭐ Star the repository
- 🐦 Share it with others
- 💬 Join discussions
- 🤝 Contribute improvements

## 📞 Community

- **Gitter Chat**: [Join the conversation](https://gitter.im/react-redux-typescript-guide/Lobby)
- **Issues**: [Ask questions or report problems](../../issues)
- **Discussions**: [Share ideas and feedback](../../discussions)

---

**Made with ❤️ by the community**
