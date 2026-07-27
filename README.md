# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Types](#advanced-types)
- [Ecosystem](#ecosystem)
- [Tutorials](#tutorials)
- [Contributors](#contributors)

## Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses common challenges and provides best practices for building type-safe applications.

### Why TypeScript with React & Redux?

- **Type Safety**: Catch errors at compile-time rather than runtime
- **Better Developer Experience**: Enhanced autocomplete, refactoring, and inline documentation
- **Maintainability**: Clear contracts between components and state management
- **Scalability**: Code that scales well as your team and codebase grow

### Who Is This For?

- Developers transitioning from JavaScript to TypeScript in React/Redux projects
- Teams establishing best practices for type-safe React applications
- Intermediate to advanced developers seeking patterns for complex scenarios

📖 **[Read the full motivation →](docs/motivation.md)**

## How to Use This Guide

This guide is organized to help you progressively learn and apply TypeScript patterns in your React/Redux applications.

### Quick Start

1. **Beginners**: Start with React component typing, then move to Redux patterns
2. **Intermediate**: Focus on Redux typing patterns and advanced component patterns
3. **Advanced**: Jump to sections relevant to your challenges and use as a reference

### Code Examples

All examples are:
- ✅ Complete with imports and types
- ✅ Production-tested patterns
- ✅ Copy-paste ready
- ✅ Well-commented

📖 **[Read the complete usage guide →](docs/how-to-use.md)**

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript
npm install --save-dev @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` with strict mode enabled:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "module": "commonjs",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## React Types

### Function Components

```typescript
import React from 'react';

type Props = {
  title: string;
  count: number;
};

const Component: React.FC<Props> = ({ title, count }) => (
  <div>
    <h1>{title}</h1>
    <p>{count}</p>
  </div>
);
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Component: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};
```

## Redux Types

### Actions

```typescript
// Action Types
enum ActionTypes {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
}

// Action Interfaces
interface IncrementAction {
  type: ActionTypes.INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: ActionTypes.DECREMENT;
  payload: number;
}

// Union Type
type CounterAction = IncrementAction | DecrementAction;

// Action Creators
const increment = (amount: number): IncrementAction => ({
  type: ActionTypes.INCREMENT,
  payload: amount,
});
```

### Reducers

```typescript
type State = {
  count: number;
};

const initialState: State = {
  count: 0,
};

const reducer = (state = initialState, action: CounterAction): State => {
  switch (action.type) {
    case ActionTypes.INCREMENT:
      return { count: state.count + action.payload };
    case ActionTypes.DECREMENT:
      return { count: state.count - action.payload };
    default:
      return state;
  }
};
```

### Typed Hooks

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';

const Component: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.count);
  const dispatch = useDispatch();
  
  return (
    <button onClick={() => dispatch(increment(1))}>
      {count}
    </button>
  );
};
```

## Advanced Types

- Discriminated Unions
- Conditional Types
- Mapped Types
- Type Guards
- Utility Types

## Ecosystem

- Redux Toolkit with TypeScript
- React Router with TypeScript
- Styled Components with TypeScript
- Testing with TypeScript

## Tutorials

- [Getting Started](docs/how-to-use.md)
- [Motivation](docs/motivation.md)
- Component Patterns
- Redux Patterns
- Advanced Patterns

## Contributors

Contributions are welcome! Please read our contributing guidelines and submit pull requests to help improve this guide.

### How to Contribute

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

---

**Found this guide helpful? Star the repo and share it with your team!** ⭐