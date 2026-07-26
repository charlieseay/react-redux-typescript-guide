# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Components](#react-components)
- [Redux](#redux)
- [Advanced Topics](#advanced-topics)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Motivation

### Why This Guide?

Combining React, Redux, and TypeScript can be challenging. While each technology has excellent documentation, understanding how they work together requires practical examples and proven patterns.

**This guide provides:**

- ✅ **Type-safe patterns** for React components and Redux
- ✅ **Production-ready examples** you can use immediately
- ✅ **Best practices** from real-world applications
- ✅ **Progressive learning** from basics to advanced topics

**[Read the full motivation →](docs/motivation.md)**

### Who Is This For?

- React developers learning TypeScript
- TypeScript developers learning React/Redux
- Teams establishing coding standards
- Anyone building type-safe React applications

## 📚 How to Use This Guide

### Quick Start

1. **Beginners**: Start from the top and work through each section
2. **Experienced**: Use as a reference for specific patterns
3. **Teams**: Adopt patterns as coding standards

### Learning Paths

**🌱 Beginner Path:**
```
Motivation → React Components → Redux Basics → Hooks
```

**🚀 Advanced Path:**
```
Jump to specific topics → Apply patterns → Explore advanced sections
```

**[Read the complete usage guide →](docs/how-to-use.md)**

## 🛠 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React, Redux, and TypeScript

### Setting Up a New Project

```bash
# Create a new TypeScript React app
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @types/react-redux

# Optional: Redux Toolkit (recommended)
npm install @reduxjs/toolkit

# Start development server
npm start
```

### Adding to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

## 📦 What's Inside

### Core Topics

- **React Components**: Functional components, class components, props, and state typing
- **Redux**: Actions, reducers, store configuration, and middleware
- **Hooks**: useState, useEffect, useReducer, custom hooks with TypeScript
- **Redux Hooks**: useSelector, useDispatch with proper typing
- **Advanced Patterns**: Generic components, HOCs, render props
- **Testing**: Type-safe testing strategies

### Code Examples

All examples are:
- ✅ Fully typed with TypeScript
- ✅ Production-ready
- ✅ Following best practices
- ✅ Tested and verified

## 🚀 Quick Examples

### Typed Functional Component

```typescript
import React from 'react';

interface Props {
  name: string;
  age: number;
  onUpdate: (name: string) => void;
}

const UserProfile: React.FC<Props> = ({ name, age, onUpdate }) => {
  return (
    <div>
      <h1>{name}</h1>
      <p>Age: {age}</p>
      <button onClick={() => onUpdate(name)}>Update</button>
    </div>
  );
};

export default UserProfile;
```

### Typed Redux Action

```typescript
// Action types
const ADD_TODO = 'ADD_TODO' as const;

// Action creators
export const addTodo = (text: string) => ({
  type: ADD_TODO,
  payload: { text, id: Date.now() }
});

// Action type inference
type TodoAction = ReturnType<typeof addTodo>;
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

- 🐛 **Report bugs**: Open an issue describing the problem
- 💡 **Suggest features**: Share ideas for new content
- 📝 **Improve docs**: Fix typos, clarify explanations
- 🔧 **Submit PRs**: Add new examples or patterns

### Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors and the React, Redux, and TypeScript communities for their excellent work and documentation.

## 📞 Support

- 💬 [Gitter Chat](https://gitter.im/react-redux-typescript-guide/Lobby)
- 🐛 [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
- 📧 Email: [maintainer email]

---

**[Start Learning →](docs/how-to-use.md)** | **[View Examples →](#quick-examples)** | **[Contribute →](#contributing)**

Made with ❤️ by the community