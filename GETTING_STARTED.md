# Getting Started with React Redux TypeScript Guide

## Motivation

This guide exists to help developers navigate the complex landscape of using React, Redux, and TypeScript together. The combination of these three powerful technologies can be challenging, especially when:

- You're new to TypeScript and need practical examples
- You want to understand best practices for type-safe Redux patterns
- You're migrating an existing React Redux project to TypeScript
- You need to maintain type safety across your entire application stack

## What You'll Learn

This guide covers:

- **Type-Safe Redux Setup**: How to configure Redux with proper TypeScript types
- **Action Creators & Reducers**: Patterns for creating type-safe actions and reducers
- **Selectors**: Best practices for writing type-safe selectors
- **Middleware**: Integrating middleware with TypeScript
- **React Components**: Connecting React components to Redux with full type safety
- **Testing**: Writing tests for your Redux TypeScript code

## How to Use This Guide

### For Beginners

1. Start with the [Basics](./docs/01-Basics.md) section
2. Read through the [Redux Setup](./docs/02-Redux-Setup.md) guide
3. Follow the [Step-by-Step Tutorial](./docs/03-Tutorial.md)
4. Reference the [Examples](./examples/) directory for working code

### For Intermediate Users

1. Review the [Advanced Patterns](./docs/04-Advanced-Patterns.md) section
2. Explore [Real-World Examples](./examples/real-world/)
3. Check out [Common Pitfalls](./docs/05-Common-Pitfalls.md)

### For Advanced Users

1. Dive into [Performance Optimization](./docs/06-Performance.md)
2. Review [Type Utilities](./docs/07-Type-Utilities.md)
3. Explore [Custom Middleware Patterns](./docs/08-Custom-Middleware.md)

## Quick Start

### Installation

```bash
npm install react redux react-redux typescript
npm install --save-dev @types/react @types/react-redux
```

### Basic Example

```typescript
// store.ts
import { createStore } from 'redux';

interface AppState {
  counter: number;
}

const initialState: AppState = {
  counter: 0,
};

type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' };

const reducer = (state = initialState, action: Action): AppState => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, counter: state.counter + 1 };
    case 'DECREMENT':
      return { ...state, counter: state.counter - 1 };
    default:
      return state;
  }
};

export const store = createStore(reducer);
```

```typescript
// App.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from './store';

const App: React.FC = () => {
  const counter = useSelector((state: AppState) => state.counter);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Counter: {counter}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>
        Increment
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>
        Decrement
      </button>
    </div>
  );
};

export default App;
```

## Navigation

- [Table of Contents](./README.md)
- [Basics](./docs/01-Basics.md)
- [Redux Setup](./docs/02-Redux-Setup.md)
- [Tutorial](./docs/03-Tutorial.md)
- [Advanced Patterns](./docs/04-Advanced-Patterns.md)
- [Common Pitfalls](./docs/05-Common-Pitfalls.md)
- [Performance](./docs/06-Performance.md)
- [Type Utilities](./docs/07-Type-Utilities.md)
- [Custom Middleware](./docs/08-Custom-Middleware.md)
- [Examples](./examples/)

## Tips for Success

1. **Start Simple**: Begin with basic Redux patterns before moving to advanced concepts
2. **Use Type Inference**: Let TypeScript infer types when possible to reduce boilerplate
3. **Reference Examples**: Look at the examples directory for working implementations
4. **Test Your Code**: Write tests as you go to catch type errors early
5. **Read the Official Docs**: Supplement this guide with official Redux and TypeScript documentation

## Common Questions

### Q: Do I need to use Redux with TypeScript?
A: No, but TypeScript can help catch Redux-related errors at compile time.

### Q: Is this guide for Redux Toolkit?
A: This guide covers both traditional Redux and Redux Toolkit patterns.

### Q: How do I migrate my existing Redux project?
A: See the [Migration Guide](./docs/09-Migration.md) for step-by-step instructions.

## Contributing

Found an issue or have a suggestion? Please open an issue or submit a pull request.

## Resources

- [Official Redux Documentation](https://redux.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [React-Redux Documentation](https://react-redux.js.org/)

## License

MIT
