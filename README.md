# React & Redux in TypeScript - Complete Guide

> **"This guide is a living compendium documenting the most important patterns and recipes on how to use React (and its Ecosystem) in a functional style using TypeScript."**

[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

## 📖 About This Guide

### Motivation & How to Use

- **[Why This Guide?](docs/MOTIVATION.md)** - Understand the motivation behind this guide and why TypeScript matters for React and Redux development
- **[How to Use This Guide](docs/HOW_TO_USE.md)** - Learn how to navigate and get the most out of this guide, including learning paths and best practices

### Goals

- Complete type safety (with [`--strict`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) flag) without losing type information downstream through all the layers of our application (e.g. no type assertions or hacking with `any` type)
- Make type annotations concise by eliminating redundancy in types using advanced TypeScript Language features like **Type Inference** and **Control flow analysis**
- Reduce repetition and complexity of types with TypeScript focused [complementary libraries](#complementary-libraries)

### Relevant Versions

- TypeScript v4.1+
- React v16.8+
- Redux v4.0+
- React-Redux v7.2+

## 📚 Table of Contents

- [Motivation & How to Use](#-about-this-guide)
  - [Why This Guide?](docs/MOTIVATION.md)
  - [How to Use This Guide](docs/HOW_TO_USE.md)
- [React Types Cheatsheet](./README.md#react-types-cheatsheet)
- [Redux Types Cheatsheet](./README.md#redux-types-cheatsheet)
- [Configuration & Dev Tools](./README.md#configuration--dev-tools)
- [Recipes](./README.md#recipes)
- [Complementary Libraries](./README.md#complementary-libraries)

---

## React Types Cheatsheet

### Function Components - FC

```tsx
import React, { FC } from 'react';

type Props = {
  message: string;
};

const MyComponent: FC<Props> = ({ message, children }) => (
  <div>
    <p>{message}</p>
    {children}
  </div>
);

export default MyComponent;
```

### Hooks

#### useState

```tsx
const [state, setState] = useState<string>('initial');
```

#### useEffect

```tsx
useEffect(() => {
  // effect logic
  return () => {
    // cleanup
  };
}, [dependencies]);
```

#### useContext

```tsx
const value = useContext(MyContext);
```

#### useReducer

```tsx
type State = { count: number };
type Action = { type: 'increment' } | { type: 'decrement' };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });
```

---

## Redux Types Cheatsheet

### Actions

```tsx
export const increment = () => ({
  type: 'INCREMENT' as const,
});

export const decrement = () => ({
  type: 'DECREMENT' as const,
});

type Action = ReturnType<typeof increment> | ReturnType<typeof decrement>;
```

### Reducers

```tsx
type State = {
  count: number;
};

const initialState: State = {
  count: 0,
};

const reducer = (state = initialState, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};
```

### Store

```tsx
import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
```

---

## Configuration & Dev Tools

### tsconfig.json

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

## Recipes

### Typing Connected Components

```tsx
import { connect, ConnectedProps } from 'react-redux';
import { RootState } from './store';

const mapState = (state: RootState) => ({
  count: state.counter.count,
});

const mapDispatch = {
  increment,
  decrement,
};

const connector = connect(mapState, mapDispatch);

type PropsFromRedux = ConnectedProps<typeof connector>;

type Props = PropsFromRedux & {
  backgroundColor: string;
};

const MyComponent: FC<Props> = ({ count, increment, backgroundColor }) => (
  <div style={{ backgroundColor }}>
    <p>{count}</p>
    <button onClick={increment}>Increment</button>
  </div>
);

export default connector(MyComponent);
```

---

## Complementary Libraries

- [utility-types](https://github.com/piotrwitek/utility-types) - Utility Types for TypeScript (think lodash for types)
- [typesafe-actions](https://github.com/piotrwitek/typesafe-actions) - Typesafe utilities for "action-creators" in Redux / Flux Architecture

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com> (http://piotrwitek.github.io)
