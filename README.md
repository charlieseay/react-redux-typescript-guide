# React Redux TypeScript Guide

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **A comprehensive guide to static typing in React & Redux apps using TypeScript**

## 📖 Table of Contents

- [Motivation](#motivation)
- [How to Use This Guide](#how-to-use-this-guide)
- [Installation](#installation)
- [React](#react)
- [Redux](#redux)
- [Advanced](#advanced)
- [Contributing](#contributing)
- [License](#license)

## Motivation

### Why This Guide?

This guide aims to be a comprehensive resource for developers working with React, Redux, and TypeScript together. While each of these technologies has excellent documentation on its own, combining them effectively requires understanding their interactions and best practices.

**Key Benefits:**

- 🛡️ **Type Safety**: Catch errors at compile-time, not in production
- 🚀 **Better DX**: Enhanced IDE support with autocomplete and inline documentation
- 📚 **Best Practices**: Community-vetted patterns for common problems
- 🔧 **Production Ready**: Real-world examples you can use immediately

**Who Should Use This Guide?**

- Developers transitioning from JavaScript to TypeScript in React/Redux projects
- Teams looking to establish type-safe patterns in their codebase
- Anyone seeking to improve code quality and maintainability

[Read more about the motivation →](docs/motivation.md)

## How to Use This Guide

### Quick Start

**For Beginners:**
1. Start with the [Installation](#installation) section
2. Read through React patterns sequentially
3. Move to Redux patterns once comfortable
4. Reference Advanced sections as needed

**For Experienced Developers:**
1. Jump directly to specific patterns you need
2. Use the search function to find topics
3. Check the Advanced section for optimization techniques

**For Teams:**
1. Review the Motivation section together
2. Establish which patterns to adopt as standards
3. Use code examples as templates
4. Contribute back patterns specific to your use cases

[Read the complete usage guide →](docs/how-to-use.md)

### Code Examples

All examples in this guide are:
- ✅ Production-ready and type-safe
- ✅ Tested with latest versions
- ✅ Following current best practices
- ✅ Ready to copy and adapt

## Installation

### Prerequisites

```bash
node >= 14.0.0
npm >= 6.0.0
```

### Setting Up a New Project

```bash
# Create a new React app with TypeScript template
npx create-react-app my-app --template typescript

# Navigate to project
cd my-app

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit

# Install TypeScript types
npm install --save-dev @types/react-redux
```

### Adding to Existing Project

```bash
# Install TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Install Redux with types
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

## React

### Function Components

```typescript
import React from 'react';

interface Props {
  name: string;
  age?: number;
}

const UserProfile: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h1>{name}</h1>
      {age && <p>Age: {age}</p>}
    </div>
  );
};

export default UserProfile;
```

### Hooks

```typescript
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

const useUser = (userId: number) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading };
};
```

## Redux

### Store Configuration

```typescript
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Typed Hooks

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

## Advanced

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

## Contributing

Contributions are welcome! Please read our [contributing guidelines](CONTRIBUTING.md) before submitting PRs.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-pattern`)
3. Commit your changes (`git commit -m 'Add amazing pattern'`)
4. Push to the branch (`git push origin feature/amazing-pattern`)
5. Open a Pull Request

### Guidelines

- Ensure code examples are type-safe and compile
- Include explanations for complex patterns
- Follow existing formatting and style
- Test examples before submitting

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

**Found this guide helpful? Give it a ⭐️ to show your support!**

**Have questions?** [Open an issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues) or [join our chat](https://gitter.im/react-redux-typescript-guide/Lobby)