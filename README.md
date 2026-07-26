# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Configuration](#configuration)
- [Recipes](#recipes)
- [Contributing](#contributing)
- [License](#license)

---

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. While each technology has excellent documentation individually, combining them effectively requires understanding their interactions and best practices.

**Key Benefits:**
- ✅ **Type Safety**: Catch errors at compile-time instead of runtime
- ✅ **Better IDE Support**: Enhanced autocomplete and refactoring capabilities
- ✅ **Self-Documenting Code**: Types serve as inline documentation
- ✅ **Easier Maintenance**: Refactor large codebases with confidence
- ✅ **Improved DX**: Better developer experience and productivity

**Who Should Use This Guide?**
- React developers transitioning to TypeScript
- TypeScript developers learning React and Redux
- Teams establishing coding standards
- Anyone looking to improve type safety in React applications

[📖 Read the full motivation →](docs/motivation.md)

---

## How to Use This Guide

### Quick Start

**For Beginners:**
1. Start with the basics and follow examples
2. Build incrementally from simple to complex
3. Reference sections as needed

**For Experienced Developers:**
1. Jump to relevant sections using the table of contents
2. Compare different approaches to the same problem
3. Integrate patterns gradually into existing codebases

### Guide Structure

- **React Types**: Component props, state, events, and hooks
- **Redux Types**: Actions, reducers, and store configuration
- **React-Redux Integration**: Connecting components with type safety
- **Advanced Patterns**: Sophisticated techniques for complex scenarios
- **Tools and Utilities**: Helper functions to reduce boilerplate

### Navigation Tips

**"How do I type..."**
- Component props? → React Types → Component Props
- Redux actions? → Redux Types → Actions
- Event handlers? → React Types → Event Handlers
- Hooks? → React Types → Hooks

[📖 Read the complete usage guide →](docs/how-to-use.md)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Recommended `tsconfig.json`:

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

---

## React Types

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => (
  <div>
    {name} is {age} years old
  </div>
);
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

function useCounter(initialValue: number = 0) {
  const [count, setCount] = useState<number>(initialValue);
  
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  
  return { count, increment, decrement };
}
```

---

## Redux Types

### Actions

```typescript
enum ActionTypes {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
}

type IncrementAction = {
  type: ActionTypes.INCREMENT;
  payload: number;
};

type DecrementAction = {
  type: ActionTypes.DECREMENT;
  payload: number;
};

type CounterAction = IncrementAction | DecrementAction;
```

### Reducers

```typescript
type CounterState = {
  value: number;
};

const initialState: CounterState = {
  value: 0,
};

function counterReducer(
  state = initialState,
  action: CounterAction
): CounterState {
  switch (action.type) {
    case ActionTypes.INCREMENT:
      return { value: state.value + action.payload };
    case ActionTypes.DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
}
```

---

## Configuration

### Store Setup

```typescript
import { createStore, combineReducers } from 'redux';
import counterReducer from './reducers/counter';

const rootReducer = combineReducers({
  counter: counterReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(rootReducer);

export default store;
```

---

## Recipes

### Connected Components

```typescript
import { connect } from 'react-redux';
import { RootState } from './store';

type StateProps = {
  count: number;
};

type DispatchProps = {
  increment: () => void;
};

type Props = StateProps & DispatchProps;

const Counter: React.FC<Props> = ({ count, increment }) => (
  <div>
    <p>Count: {count}</p>
    <button onClick={increment}>Increment</button>
  </div>
);

const mapStateToProps = (state: RootState): StateProps => ({
  count: state.counter.value,
});

const mapDispatchToProps: DispatchProps = {
  increment: () => ({ type: ActionTypes.INCREMENT, payload: 1 }),
};

export default connect(mapStateToProps, mapDispatchToProps)(Counter);
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Guidelines

- Ensure examples are complete and working
- Follow existing code style and conventions
- Add comments to explain complex patterns
- Update documentation as needed

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Redux Documentation](https://redux.js.org/)
- [React Redux Documentation](https://react-redux.js.org/)

---

**Found this guide helpful? Give it a ⭐️ on [GitHub](https://github.com/piotrwitek/react-redux-typescript-guide)!**
