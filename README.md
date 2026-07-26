# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Advanced](#advanced)
- [Examples](#examples)
- [Contributing](#contributing)

---

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. While each technology has excellent documentation individually, combining them effectively requires understanding their interactions and best practices.

**Key Benefits:**
- 🛡️ **Type Safety** - Catch errors at compile-time rather than runtime
- 🚀 **Enhanced IDE Support** - Better autocomplete, navigation, and refactoring
- 📚 **Self-Documenting Code** - Types serve as inline documentation
- 🔧 **Confidence in Refactoring** - Type system ensures changes don't break functionality
- 👥 **Team Collaboration** - Consistent patterns for better teamwork

### Who Is This For?

- React developers looking to add TypeScript to their projects
- TypeScript developers wanting to learn React and Redux
- Teams seeking consistent patterns and best practices
- Anyone building production-ready React applications

[Read more about the motivation →](docs/motivation.md)

---

## How to Use This Guide

### Quick Start

This guide is organized to help you learn progressively:

**For Beginners:**
1. Start with the Introduction section
2. Follow the Setup guide
3. Work through React basics before Redux
4. Practice with provided examples

**For Intermediate Users:**
1. Jump to specific sections you need
2. Study Redux patterns for type-safe state management
3. Explore advanced patterns

**For Advanced Users:**
1. Reference specific patterns as needed
2. Check the Advanced section for complex scenarios
3. Contribute your own patterns

### Learning Paths

**Path 1: React with TypeScript**
- Basic Components → Props & State → Hooks → Events → Refs

**Path 2: Redux with TypeScript**
- Actions → Reducers → Store → Selectors → Middleware

**Path 3: Advanced Patterns**
- HOCs → Render Props → Context API → Custom Hooks → Performance

[Read the complete usage guide →](docs/how-to-use.md)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` file:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "module": "commonjs",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

---

## React

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age?: number;
};

const Component: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      {name} {age && `(${age})`}
    </div>
  );
};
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

---

## Redux

### Actions

```typescript
type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'ADD'; payload: number };

const increment = (): Action => ({ type: 'INCREMENT' });
const decrement = (): Action => ({ type: 'DECREMENT' });
const add = (value: number): Action => ({ type: 'ADD', payload: value });
```

### Reducers

```typescript
type State = {
  count: number;
};

const initialState: State = {
  count: 0
};

const reducer = (state = initialState, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'ADD':
      return { count: state.count + action.payload };
    default:
      return state;
  }
};
```

---

## Advanced

### Custom Hooks

```typescript
import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

---

## Examples

Check out complete working examples in the `/examples` directory:

- Basic Counter App
- Todo List with Redux
- Async Data Fetching
- Form Handling
- Advanced Patterns

---

## Contributing

Contributions are welcome! Please:

1. Open an issue to discuss your idea
2. Fork the repository
3. Create a feature branch
4. Submit a pull request

### Guidelines

- Follow existing code style
- Add tests for new patterns
- Update documentation
- Ensure all examples work

---

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://reactjs.org/docs/)
- [Redux Documentation](https://redux.js.org/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**
