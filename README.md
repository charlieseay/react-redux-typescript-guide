# React Redux TypeScript Guide

> **"Complete guide to static typing in React & Redux apps using TypeScript"**

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

## Motivation & How to Use This Guide

👉 **[Read about the motivation behind this guide](docs/motivation.md)**

👉 **[Learn how to use this guide effectively](docs/how-to-use.md)**

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It offers practical, production-ready examples and patterns that help you:

- Achieve full type safety across your React and Redux application
- Reduce boilerplate while maintaining excellent type inference
- Learn best practices for combining these technologies
- Migrate existing JavaScript codebases to TypeScript

### Who Is This For?

- **Beginners**: New to TypeScript and want to use it with React/Redux
- **Intermediate Developers**: Looking to improve TypeScript skills in React/Redux apps
- **Teams**: Standardizing on TypeScript for React/Redux projects
- **Migrators**: Converting JavaScript codebases to TypeScript

### How to Use This Guide

- **Beginners**: Start from the top and work through each section
- **Experienced Developers**: Jump to specific sections as needed
- **Teams**: Use as a reference for establishing coding standards
- **Quick Reference**: Bookmark for common patterns and solutions

📖 **[Full guide on how to use this resource](docs/how-to-use.md)**

---

## Table of Contents

- [Motivation & How to Use](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Advanced Types](#advanced-types)
- [Ecosystem](#ecosystem)
- [Tutorials](#tutorials)
- [Contributors](#contributors)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev @types/react @types/react-dom @types/react-redux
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

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age?: number;
};

const MyComponent: React.FC<Props> = ({ name, age = 0 }) => {
  return <div>{name} is {age} years old</div>;
};
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const MyComponent: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};
```

---

## Redux Types Cheatsheet

### Actions

```typescript
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';

interface IncrementAction {
  type: typeof INCREMENT;
  payload: number;
}

interface DecrementAction {
  type: typeof DECREMENT;
  payload: number;
}

type CounterActionTypes = IncrementAction | DecrementAction;
```

### Reducers

```typescript
interface CounterState {
  count: number;
}

const initialState: CounterState = {
  count: 0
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

## Ecosystem

- [Redux Toolkit](https://redux-toolkit.js.org/) - Official recommended approach for Redux
- [React Router](https://reactrouter.com/) - Routing with TypeScript
- [Styled Components](https://styled-components.com/) - CSS-in-JS with TypeScript

---

## Tutorials

- [Official TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Redux TypeScript Quick Start](https://redux.js.org/usage/usage-with-typescript)

---

## Contributors

Thank you to all contributors who help improve this guide!

---

## License

MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.