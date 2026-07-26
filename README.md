# React Redux TypeScript Guide

*"Complete guide to static typing in React & Redux apps using TypeScript"*

[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> #### _Found it useful? Want more updates?_
> [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

> _[The Mighty Tutorial](https://github.com/piotrwitek/typesafe-actions#behold-the-mighty-tutorial) for `typesafe-actions` is now live!_

## Motivation & How to Use This Guide

### 📖 [Read the Motivation](docs/motivation.md)
Understand why this guide exists and how it can help you build better React and Redux applications with TypeScript.

### 🚀 [Learn How to Use This Guide](docs/how-to-use.md)
Get the most out of this resource with our comprehensive guide on navigation, learning paths, and best practices.

---

## Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Advanced Types](#advanced-types)
- [Recipes](#recipes)
- [Examples](#examples)
- [Contributors](#contributors)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` in your project root:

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
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

---

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const MyComponent: React.FC<Props> = ({ name, age = 25 }) => {
  return (
    <div>
      {name} is {age} years old
    </div>
  );
};
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);
  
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

## Redux Types Cheatsheet

### Actions

```typescript
// Action Types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';

// Action Creators
interface IncrementAction {
  type: typeof INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: typeof DECREMENT;
  payload: number;
}

type CounterActionTypes = IncrementAction | DecrementAction;

const increment = (amount: number): IncrementAction => ({
  type: INCREMENT,
  payload: amount,
});

const decrement = (amount: number): DecrementAction => ({
  type: DECREMENT,
  payload: amount,
});
```

### Reducers

```typescript
interface CounterState {
  count: number;
}

const initialState: CounterState = {
  count: 0,
};

function counterReducer(
  state = initialState,
  action: CounterActionTypes
): CounterState {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + action.payload };
    case DECREMENT:
      return { count: state.count - action.payload };
    default:
      return state;
  }
}
```

---

## Advanced Types

### Generic Components

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <div>{items.map(renderItem)}</div>;
}
```

---

## Recipes

### Typed Redux Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

---

## Examples

Check out the `/examples` directory for complete working examples.

---

## Contributors

Thanks to all contributors who have helped make this guide better!

---

## License

MIT License

Copyright (c) 2017 Piotr Witek

---

**[⬆ back to top](#table-of-contents)**
