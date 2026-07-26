# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

> A comprehensive guide to using React, Redux, and TypeScript together with best practices and production-ready patterns.

## 📚 [Motivation](docs/motivation.md) | 🚀 [How to Use This Guide](docs/how-to-use.md)

---

## Table of Contents

- [Motivation](docs/motivation.md) - Why this guide exists and what problems it solves
- [How to Use This Guide](docs/how-to-use.md) - Get the most out of this resource
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Patterns](#advanced-patterns)
- [Examples](#examples)
- [Contributing](#contributing)
- [License](#license)

## Quick Start

### New to This Guide?

1. **Read the [Motivation](docs/motivation.md)** to understand why TypeScript with React and Redux
2. **Check [How to Use This Guide](docs/how-to-use.md)** for learning strategies
3. **Start with [Installation](#installation)** to set up your project
4. **Follow the sections** in order or jump to what you need

### Looking for Something Specific?

Use the search function or browse the table of contents above.

## Installation

```bash
# Create a new React app with TypeScript
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install TypeScript types
npm install --save-dev @types/react-redux
```

## React Types

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default MyComponent;
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState<number>(initialValue);

  useEffect(() => {
    console.log(`Count changed to: ${count}`);
  }, [count]);

  return { count, setCount };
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

// Action Creators
const increment = (amount: number) => ({
  type: ActionTypes.INCREMENT as const,
  payload: amount,
});

const decrement = (amount: number) => ({
  type: ActionTypes.DECREMENT as const,
  payload: amount,
});

// Action Type
type Action = ReturnType<typeof increment> | ReturnType<typeof decrement>;
```

### Reducers

```typescript
type State = {
  count: number;
};

const initialState: State = {
  count: 0,
};

const reducer = (state = initialState, action: Action): State => {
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

### Store

```typescript
import { createStore } from 'redux';
import { useSelector, useDispatch } from 'react-redux';

const store = createStore(reducer);

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector(selector);
export const useAppDispatch = () => useDispatch<AppDispatch>();
```

## Advanced Patterns

For advanced patterns, async actions, middleware typing, and more, see the full documentation sections.

## Examples

Check out the `/examples` directory for complete working examples:

- Basic counter app
- Todo list with async actions
- Shopping cart
- Authentication flow

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Resources

- **[Motivation](docs/motivation.md)** - Understanding the why
- **[How to Use This Guide](docs/how-to-use.md)** - Getting started
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Redux Documentation](https://redux.js.org/introduction/getting-started)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**[⬆ back to top](#table-of-contents)**
