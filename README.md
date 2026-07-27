# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Contributing](#contributing)
- [License](#license)

---

## Motivation

### Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. The combination of these technologies offers a powerful foundation for building scalable, maintainable applications.

**Key Benefits:**
- ✅ **Type Safety** - Catch errors at compile-time rather than runtime
- 🚀 **Better Developer Experience** - Enhanced IDE support with autocomplete and refactoring
- 📚 **Maintainability** - Self-documenting code that's easier to understand
- 🎯 **Scalability** - Build applications that grow without becoming unmanageable
- 💎 **Best Practices** - Learn proven patterns used in production

**Who Is This For?**
- Developers adding TypeScript to React/Redux projects
- TypeScript developers learning React and Redux patterns
- Teams establishing consistent coding patterns
- Anyone wanting to improve code quality and reduce bugs

[Read more about our motivation →](docs/motivation.md)

---

## How to Use This Guide

### Quick Start

**For Beginners:**
1. Start with the basics section
2. Work through examples in order
3. Try implementing examples in your own project
4. Refer back as needed

**For Experienced Developers:**
1. Jump to sections relevant to your needs
2. Use as a reference guide
3. Focus on advanced patterns and recipes
4. Compare with your current patterns

**For Teams:**
1. Review the guide together
2. Discuss which patterns fit your needs
3. Create a team style guide based on these patterns
4. Use examples as templates

### Code Examples

All examples are:
- ✨ Production-ready and tested
- 📝 Fully typed with explanatory comments
- 🔧 Ready to copy and adapt
- 🎓 Demonstrating best practices

[Read the complete usage guide →](docs/how-to-use.md)

---

## Installation

### Prerequisites

```bash
npm install --save react react-dom redux react-redux
npm install --save-dev typescript @types/react @types/react-dom @types/react-redux
```

### TypeScript Configuration

Create a `tsconfig.json` file:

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

type Props = {
  name: string;
  age?: number;
};

const Component: React.FC<Props> = ({ name, age = 0 }) => {
  return <div>{name} is {age} years old</div>;
};
```

### Hooks

```typescript
import React, { useState, useEffect } from 'react';

const Component: React.FC = () => {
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
type Action = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'ADD'; payload: number };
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
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'ADD':
      return { count: state.count + action.payload };
    default:
      return state;
  }
};
```

---

## Contributing

Contributions are welcome! This is a community-driven guide.

**Ways to contribute:**
- 🐛 Report issues or unclear sections
- 💡 Suggest improvements or new topics
- 🔧 Fix typos or errors
- 📖 Add examples for common use cases
- ⭐ Star the repository

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## License

MIT License

Copyright (c) 2017-present Piotr Witek

---

**Found this guide helpful? Give it a ⭐️!**
