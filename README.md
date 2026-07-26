# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## 📖 Documentation

- **[Motivation](./docs/motivation.md)** - Why this guide exists and what problems it solves
- **[How to Use This Guide](./docs/how-to-use.md)** - Get the most out of this resource

## Table of Contents

- [Motivation & How to Use](#-documentation)
- [Installation](#installation)
- [React Types](#react-types)
  - [Function Components](#function-components)
  - [Class Components](#class-components)
  - [Hooks](#hooks)
  - [Event Handlers](#event-handlers)
- [Redux Types](#redux-types)
  - [Actions](#actions)
  - [Reducers](#reducers)
  - [Store](#store)
  - [Connected Components](#connected-components)
- [Advanced Patterns](#advanced-patterns)
- [Recipes](#recipes)
- [Contributing](#contributing)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create or update your `tsconfig.json`:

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

interface Props {
  name: string;
  age?: number;
}

// Using React.FC
const Greeting: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      Hello {name}, {age ? `you are ${age} years old` : 'age unknown'}
    </div>
  );
};

// Or without React.FC
const Greeting = ({ name, age }: Props): JSX.Element => {
  return (
    <div>
      Hello {name}, {age ? `you are ${age} years old` : 'age unknown'}
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

function Counter() {
  // Type inference works automatically
  const [count, setCount] = useState(0);
  
  // Explicit typing when needed
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Effect logic
  }, [count]);
  
  return <div>Count: {count}</div>;
}
```

---

## Redux Types

### Actions

```typescript
// Action types
enum ActionTypes {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
}

// Action interfaces
interface IncrementAction {
  type: ActionTypes.INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: ActionTypes.DECREMENT;
  payload: number;
}

// Union type for all actions
type CounterAction = IncrementAction | DecrementAction;

// Action creators
const increment = (amount: number): IncrementAction => ({
  type: ActionTypes.INCREMENT,
  payload: amount,
});

const decrement = (amount: number): DecrementAction => ({
  type: ActionTypes.DECREMENT,
  payload: amount,
});
```

### Reducers

```typescript
interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterReducer = (
  state = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case ActionTypes.INCREMENT:
      return { value: state.value + action.payload };
    case ActionTypes.DECREMENT:
      return { value: state.value - action.payload };
    default:
      return state;
  }
};
```

### Store

```typescript
import { createStore } from 'redux';
import { useSelector, useDispatch } from 'react-redux';

// Root state type
interface RootState {
  counter: CounterState;
}

const store = createStore(counterReducer);

// Typed hooks
const useAppSelector = <T>(selector: (state: RootState) => T): T => {
  return useSelector(selector);
};

const useAppDispatch = () => useDispatch<typeof store.dispatch>();
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**[⬆ back to top](#table-of-contents)**