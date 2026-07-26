# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

### **Found it useful? Want more updates?**
[**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

---

## 📖 Table of Contents

- [Motivation](docs/motivation.md) - Why this guide exists and what problems it solves
- [How to Use This Guide](docs/how-to-use.md) - Navigation tips and learning paths
- [React Types](#react-types)
- [Redux Types](#redux-types)
- [Advanced Types](#advanced-types)
- [Best Practices](#best-practices)
- [Ecosystem](#ecosystem)
- [Tutorials](#tutorials)
- [Contributors](#contributors)

---

## 🎯 Motivation

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses the challenges of:

- Ensuring end-to-end type safety
- Reducing boilerplate while maintaining clarity
- Following modern best practices
- Migrating existing codebases to TypeScript

**[Read the full motivation →](docs/motivation.md)**

## 📚 How to Use This Guide

Whether you're a beginner or an advanced user, this guide has something for you:

- **Beginners**: Start with React Types and work your way through
- **Intermediate**: Jump to specific topics you need
- **Advanced**: Explore advanced patterns and contribute your own

**[Read the complete usage guide →](docs/how-to-use.md)**

---

## React Types

### Function Components

```typescript
import React from 'react';

type Props = {
  name: string;
  age: number;
};

const User: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
};

export default User;
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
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

export default Counter;
```

---

## Redux Types

### Actions

```typescript
interface IncrementAction {
  type: 'INCREMENT';
  payload: number;
}

interface DecrementAction {
  type: 'DECREMENT';
  payload: number;
}

type CounterAction = IncrementAction | DecrementAction;

const increment = (amount: number): IncrementAction => ({
  type: 'INCREMENT',
  payload: amount,
});

const decrement = (amount: number): DecrementAction => ({
  type: 'DECREMENT',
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
    case 'INCREMENT':
      return { value: state.value + action.payload };
    case 'DECREMENT':
      return { value: state.value - action.payload };
    default:
      return state;
  }
};

export default counterReducer;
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
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

export default List;
```

---

## Best Practices

### ✅ Do's

- Use strict TypeScript configuration
- Leverage type inference when possible
- Define explicit return types for functions
- Use discriminated unions for actions
- Prefer interfaces over types for objects

### ❌ Don'ts

- Avoid using `any` type
- Don't ignore TypeScript errors
- Avoid type assertions unless necessary
- Don't over-complicate types

---

## Ecosystem

### Recommended Libraries

- **Redux Toolkit** - Official, opinionated Redux toolset
- **React Router** - Declarative routing for React
- **Formik** - Build forms in React
- **React Query** - Data fetching and caching
- **Styled Components** - CSS-in-JS with TypeScript support

---

## Tutorials

- [Getting Started with React and TypeScript](docs/tutorials/getting-started.md)
- [Redux Toolkit with TypeScript](docs/tutorials/redux-toolkit.md)
- [Advanced Patterns](docs/tutorials/advanced-patterns.md)
- [Testing React TypeScript Applications](docs/tutorials/testing.md)

---

## Contributors

Thanks to all contributors who have helped make this guide better!

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## License

MIT License - see [LICENSE](LICENSE) for details

---

## Support

If you find this guide helpful:

- ⭐ Star the repository
- 🐦 Share it on social media
- 💬 Join the discussion on Gitter
- 🤝 Contribute improvements

**[Back to top](#react-redux-typescript-guide)**
