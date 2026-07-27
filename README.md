# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Advanced](#advanced)
- [Recipes](#recipes)
- [Contributing](#contributing)

## 🎯 Motivation

This guide provides practical patterns for using React and Redux with TypeScript. It helps you:

- **Write type-safe code** that catches errors at compile time
- **Improve developer experience** with better IDE support and autocomplete
- **Build maintainable applications** with self-documenting code
- **Scale your projects** with confidence

### Why TypeScript?

- ✅ Static type checking
- ✅ Enhanced IDE support
- ✅ Better refactoring capabilities
- ✅ Improved code documentation
- ✅ Easier collaboration in teams

### Who Is This For?

- Developers transitioning from JavaScript to TypeScript
- Teams establishing TypeScript patterns and conventions
- Anyone seeking practical React + Redux + TypeScript examples

[Read more about the motivation →](docs/motivation.md)

## 📚 How to Use This Guide

### Quick Start

1. **Browse** the table of contents to find what you need
2. **Study** the code examples and explanations
3. **Try** the examples in your own project
4. **Adapt** the patterns to your specific needs

### Learning Paths

**For Beginners:**
- Start with [Installation](#installation)
- Work through [React](#react) basics
- Progress to [Redux](#redux) patterns
- Explore [Advanced](#advanced) topics when ready

**For Experienced Developers:**
- Jump to specific sections using the table of contents
- Check [Recipes](#recipes) for common use cases
- Use as a reference guide for your team

**For Teams:**
- Review together to establish conventions
- Adopt patterns that fit your project
- Contribute back your discoveries

[Read the complete guide on how to use this resource →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Setting Up a New Project

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### Adding to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/node @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

## ⚛️ React

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default UserProfile;
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
};
```

## 🔄 Redux

### Actions

```typescript
// Action types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// Action types union
type CounterAction = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;
```

### Reducers

```typescript
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0
};

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + 1 };
    case DECREMENT:
      return { value: state.value - 1 };
    default:
      return state;
  }
};
```

## 🚀 Advanced

Explore advanced patterns including:

- Async actions with thunks
- Middleware typing
- Selectors with reselect
- Normalized state patterns
- Performance optimization

## 📖 Recipes

Common use cases and solutions:

- Form handling
- API integration
- Authentication flows
- Error handling
- Testing strategies

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

## 📄 License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## 🙏 Acknowledgments

Thanks to all contributors who have helped make this guide better!

---

**[⬆ back to top](#table-of-contents)**
