# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Patterns](#advanced-patterns)
- [Contributing](#contributing)
- [License](#license)

## Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses the challenges of:

- **Type Safety**: Ensuring type safety across your entire application stack
- **Best Practices**: Understanding recommended patterns for combining these technologies
- **Real-World Examples**: Finding practical, production-ready code examples
- **Reduced Boilerplate**: Minimizing repetitive code while maintaining type safety

### Why This Guide?

While React, Redux, and TypeScript each have excellent individual documentation, combining them effectively requires understanding their interactions. This guide bridges that gap by providing:

✅ Type-safe patterns for common scenarios
✅ Practical, copy-paste ready code examples
✅ Modern approaches using the latest features
✅ Progressive learning from basic to advanced topics

**[Read more about the motivation →](docs/MOTIVATION.md)**

## How to Use This Guide

This guide serves as both a learning resource and reference manual:

### For Beginners
1. Start with the basics and work through sections sequentially
2. Try examples in the included playground project
3. Build understanding progressively

### For Experienced Developers
1. Use as a quick reference for specific patterns
2. Compare different approaches for your use case
3. Integrate patterns incrementally into existing projects

### Quick Start

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git

# Navigate to playground
cd react-redux-typescript-guide/playground

# Install and run
npm install
npm start
```

**[Read the complete usage guide →](docs/HOW_TO_USE.md)**

## Installation

### Prerequisites

```bash
# Install TypeScript
npm install --save-dev typescript

# Install React type definitions
npm install --save-dev @types/react @types/react-dom

# Install Redux type definitions
npm install --save-dev @types/react-redux
```

### Recommended tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "lib": ["ES2015", "DOM"],
    "jsx": "react",
    "module": "commonjs",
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
import { useState, useEffect } from 'react';

const Component = () => {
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
type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'SET_COUNT'; payload: number };

const increment = (): Action => ({ type: 'INCREMENT' });
const decrement = (): Action => ({ type: 'DECREMENT' });
const setCount = (count: number): Action => ({ type: 'SET_COUNT', payload: count });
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
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    case 'SET_COUNT':
      return { ...state, count: action.payload };
    default:
      return state;
  }
};
```

## Advanced Patterns

### Type-Safe useSelector

```typescript
import { useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState } from './store';

export const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;

// Usage
const Component = () => {
  const count = useTypedSelector(state => state.count);
  return <div>{count}</div>;
};
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Open an issue first to discuss what you would like to change
2. Ensure your code follows the existing style
3. Update documentation as needed
4. Add tests if applicable

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? [⭐ Star it on GitHub](https://github.com/piotrwitek/react-redux-typescript-guide)**
