# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> A comprehensive guide to static typing in React & Redux apps using TypeScript

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Recipes](#recipes)
- [Contributors](#contributors)
- [License](#license)

## 🎯 Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It aims to help you:

- **Write type-safe code** that catches errors at compile-time
- **Improve developer experience** with better IDE support and autocomplete
- **Scale applications** with confidence using TypeScript's type system
- **Follow best practices** for modern React and Redux development

### Why TypeScript with React & Redux?

- ✅ **Type Safety**: Catch bugs before runtime
- ✅ **Better Refactoring**: Rename and restructure with confidence
- ✅ **Self-Documenting**: Types serve as inline documentation
- ✅ **Enhanced IDE Support**: IntelliSense and autocomplete
- ✅ **Team Collaboration**: Clear contracts between code modules

[Read more about motivation →](docs/motivation.md)

## 📚 How to Use This Guide

This guide is organized to accommodate different learning styles and experience levels:

### For Beginners

1. Start with the basics and work through sequentially
2. Try out code examples in your own project
3. Reference the glossary for unfamiliar terms

### For Experienced Developers

1. Jump to relevant sections using the table of contents
2. Check the recipes section for quick solutions
3. Use as a reference for specific typing challenges

### For Teams

1. Establish coding standards based on guide recommendations
2. Use as onboarding material for new team members
3. Reference during code reviews for consistency

[Read the complete usage guide →](docs/how-to-use.md)

## 🚀 Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Setting Up TypeScript

```bash
# Install TypeScript
npm install --save-dev typescript

# Install React types
npm install --save-dev @types/react @types/react-dom

# Install Redux types
npm install --save-dev @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` file:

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

## 📝 React Types Cheatsheet

### Functional Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const Component: React.FC<Props> = ({ name, age }) => {
  return <div>{name} {age}</div>;
};
```

### Hooks

```typescript
const [state, setState] = useState<string>('');
const ref = useRef<HTMLDivElement>(null);
```

### Events

```typescript
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};
```

## 🔄 Redux Types Cheatsheet

### Actions

```typescript
interface Action {
  type: string;
  payload?: any;
}

const action: Action = {
  type: 'ADD_TODO',
  payload: { text: 'Learn TypeScript' }
};
```

### Reducers

```typescript
interface State {
  todos: string[];
}

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TODO':
      return { ...state, todos: [...state.todos, action.payload.text] };
    default:
      return state;
  }
};
```

## 🍳 Recipes

Common patterns and solutions:

- Component Props Patterns
- Redux Connected Components
- Async Actions with Thunks
- Custom Hooks
- Higher-Order Components
- Render Props
- Context API

## 🤝 Contributors

Thanks to all contributors who have helped make this guide better!

## 📄 License

MIT License - feel free to use this guide in your projects.

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Have suggestions?** Open an issue or submit a pull request.

**Questions?** Join our [Gitter chat](https://gitter.im/react-redux-typescript-guide/Lobby) for discussions.
