# React Redux TypeScript Guide

_"Complete guide to static typing in React & Redux apps using TypeScript"_

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> ### **Updated for TypeScript 4.x+ and modern React patterns (Hooks, Context API)**

## Motivation & How to Use This Guide

👉 **[Read the Motivation](docs/motivation.md)** - Learn why this guide exists and what problems it solves

👉 **[How to Use This Guide](docs/how-to-use.md)** - Get the most out of this resource with recommended learning paths

## Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Goals](#goals)
- [Playground Project](#playground-project)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
  - [Function Components](#function-components)
  - [Class Components](#class-components)
  - [Hooks](#hooks)
  - [Context](#context)
  - [Higher-Order Components](#higher-order-components)
  - [Render Props](#render-props)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
  - [Actions](#actions)
  - [Reducers](#reducers)
  - [Store](#store)
  - [Async Actions](#async-actions)
  - [Selectors](#selectors)
- [Advanced Types](#advanced-types)
- [Tutorials & Examples](#tutorials--examples)
- [Contributors](#contributors)
- [License](#license)

## Goals

- Complete type safety (with [`--strict`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) flag) without losing type information downstream through all the layers of our application (e.g., no type assertions or hacking with `any` type)
- Make type annotations concise by eliminating redundancy in types using advanced TypeScript Language features like **Type Inference** and **Control flow analysis**
- Reduce repetition and complexity of types with TypeScript focused [complementary libraries](#complementary-libraries)

## Playground Project

Check out the [Playground Project](https://github.com/piotrwitek/react-redux-typescript-guide/tree/master/playground) to see the guide examples in action.

## Installation

To use TypeScript with React and Redux, you'll need:

```bash
npm install --save typescript react react-dom redux react-redux
npm install --save-dev @types/react @types/react-dom @types/react-redux
```

For a complete setup guide, see the [Installation section](docs/installation.md).

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

type Props = {
  title: string;
  count: number;
};

const MyComponent: React.FC<Props> = ({ title, count }) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
    </div>
  );
};

export default MyComponent;
```

### Class Components

```typescript
import React from 'react';

type Props = {
  title: string;
};

type State = {
  count: number;
};

class MyComponent extends React.Component<Props, State> {
  state: State = {
    count: 0,
  };

  render() {
    return (
      <div>
        <h1>{this.props.title}</h1>
        <p>Count: {this.state.count}</p>
      </div>
    );
  }
}

export default MyComponent;
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const MyComponent: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default MyComponent;
```

## Redux Types Cheatsheet

### Actions

```typescript
// Action Types
export const INCREMENT = 'INCREMENT' as const;
export const DECREMENT = 'DECREMENT' as const;

// Action Creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// Action Types Union
type CounterAction = ReturnType<typeof increment> | ReturnType<typeof decrement>;
```

### Reducers

```typescript
type CounterState = {
  count: number;
};

const initialState: CounterState = {
  count: 0,
};

const counterReducer = (state = initialState, action: CounterAction): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default counterReducer;
```

### Store

```typescript
import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
```

## Advanced Types

For advanced TypeScript patterns and techniques, see the [Advanced Types section](docs/advanced-types.md).

## Tutorials & Examples

Check out the [Examples directory](examples/) for complete working examples.

## Contributors

Thanks to all contributors! See [CONTRIBUTORS.md](CONTRIBUTORS.md) for the full list.

## License

MIT License

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.