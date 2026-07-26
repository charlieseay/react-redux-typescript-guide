# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Contributing](#contributing)
- [License](#license)

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. While each technology has excellent documentation, combining them effectively requires understanding their integration points and best practices.

**Key Benefits:**
- 🎯 **Type Safety**: End-to-end type safety from actions to components
- 📚 **Practical Examples**: Production-ready code you can use immediately
- 🚀 **Modern Patterns**: Up-to-date with latest versions and best practices
- 🤝 **Community-Driven**: Built with feedback from the TypeScript community

**Who Is This For?**
- React developers learning TypeScript
- TypeScript developers learning React and Redux
- Teams migrating JavaScript codebases to TypeScript
- Anyone seeking type-safe state management patterns

[Read full motivation →](docs/MOTIVATION.md)

## How to Use This Guide

### Quick Start

**Prerequisites:**
- Basic JavaScript/ES6+ knowledge
- Familiarity with React fundamentals
- Understanding of Redux concepts
- Basic TypeScript knowledge

**Navigation:**
- **Beginners**: Follow sequentially from start to finish
- **Intermediate**: Jump to specific sections you need
- **Advanced**: Use as a reference for patterns and edge cases

**Learning Approach:**
1. Start with typing a single component
2. Expand to Redux actions and reducers
3. Refine type safety as you learn
4. Practice with real projects

[Read complete usage guide →](docs/HOW_TO_USE.md)

### Code Examples

All examples are:
- ✅ Copy-paste ready
- ✅ Production-tested
- ✅ Fully typed
- ✅ Include necessary imports

## Installation

### Required Dependencies

```bash
# Core dependencies
npm install react react-dom redux react-redux

# TypeScript and type definitions
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create `tsconfig.json` in your project root:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "module": "ESNext",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

// Using React.FC
const Component: React.FC<Props> = ({ name, age }) => (
  <div>{name} {age}</div>
);

// Using function declaration (recommended)
function Component({ name, age }: Props) {
  return <div>{name} {age}</div>;
}
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

function Component() {
  // Type inference works
  const [count, setCount] = useState(0);
  
  // Explicit typing when needed
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Effect logic
  }, []);
}
```

## Redux Types Cheatsheet

### Actions

```typescript
// Action types
const INCREMENT = 'INCREMENT' as const;
const DECREMENT = 'DECREMENT' as const;

// Action creators
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });

// Action type union
type Action = 
  | ReturnType<typeof increment>
  | ReturnType<typeof decrement>;
```

### Reducers

```typescript
interface State {
  count: number;
}

const initialState: State = {
  count: 0
};

function reducer(state = initialState, action: Action): State {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
}
```

### Typed Hooks

```typescript
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState, AppDispatch } from './store';

// Create typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Usage in components
function Component() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(state => state.counter.count);
  
  return <button onClick={() => dispatch(increment())}>{count}</button>;
}
```

## Project Structure

```
src/
├── components/          # React components
│   ├── common/         # Reusable components
│   └── features/       # Feature-specific components
├── store/              # Redux store configuration
│   ├── actions/        # Action creators
│   ├── reducers/       # Reducers
│   ├── types/          # Type definitions
│   └── index.ts        # Store setup
├── hooks/              # Custom hooks
├── types/              # Shared TypeScript types
└── utils/              # Utility functions
```

## Contributing

Contributions are welcome! Here's how you can help:

1. **Report Issues**: Found a bug or outdated information? [Open an issue](../../issues)
2. **Suggest Improvements**: Have ideas for better patterns? Share them!
3. **Submit PRs**: Fix typos, add examples, or improve documentation
4. **Share Knowledge**: Help others in discussions and issues

### Contribution Guidelines

- Ensure code examples are tested and working
- Follow existing code style and conventions
- Add clear explanations for complex patterns
- Update table of contents if adding new sections

## Resources

### Official Documentation
- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Redux TypeScript Guide](https://react-redux.js.org/using-react-redux/usage-with-typescript)

### Community
- [GitHub Discussions](../../discussions)
- [Gitter Chat](https://gitter.im/react-redux-typescript-guide/Lobby)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react+redux+typescript)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful?** Give it a ⭐️ to show your support!

**Questions or suggestions?** [Open an issue](../../issues) or join our [Gitter chat](https://gitter.im/react-redux-typescript-guide/Lobby).
