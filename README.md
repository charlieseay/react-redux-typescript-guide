# React Redux TypeScript Guide

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> **The complete guide to static typing in "React & Redux" apps using TypeScript**

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Configuration](#configuration)
- [Recipes](#recipes)
- [Ecosystem](#ecosystem)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)

---

## Motivation & How to Use This Guide

### 🎯 Why This Guide?

This guide provides a comprehensive resource for developers working with React, Redux, and TypeScript together. It addresses common challenges and provides best practices for building type-safe applications.

**Key Benefits:**
- ✅ **Type Safety**: Catch errors at compile-time rather than runtime
- 🚀 **Better Developer Experience**: Improved autocomplete and refactoring
- 📈 **Scalability**: Build maintainable codebases that scale
- 🎓 **Best Practices**: Industry-standard patterns and approaches
- 🐛 **Reduced Bugs**: Prevent common runtime errors through static typing

**[Read Full Motivation →](docs/MOTIVATION.md)**

### 📚 How to Use This Guide

This guide is designed to be both a **learning resource** and a **reference manual**.

#### Learning Paths:

**🌱 Complete Beginner**
```
Motivation → Installation → React Types Cheatsheet → Practice
```

**⚛️ React Developer Learning TypeScript**
```
Installation → React Types Cheatsheet → Your Projects → Advanced Recipes
```

**📘 TypeScript Developer Learning React/Redux**
```
React Types → Redux Types → Integration Recipes → Ecosystem
```

**🔍 Quick Reference**
```
Jump to the section you need → Copy/adapt the pattern → Return when needed
```

**[Read Complete Usage Guide →](docs/HOW_TO_USE.md)**

---

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Basic knowledge of React and TypeScript

### Create a New Project

```bash
# Using Create React App
npx create-react-app my-app --template typescript
cd my-app

# Or using Vite (recommended for faster development)
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

### Add Redux

```bash
# Install Redux Toolkit and React-Redux
npm install @reduxjs/toolkit react-redux

# TypeScript types (if not included)
npm install --save-dev @types/react-redux
```

### Add to Existing Project

```bash
# Add TypeScript
npm install --save-dev typescript @types/react @types/react-dom

# Add Redux dependencies
npm install @reduxjs/toolkit react-redux
npm install --save-dev @types/react-redux

# Initialize TypeScript config
npx tsc --init
```

---

## React Types Cheatsheet

### Function Components

```typescript
import React from 'react';

// Simple component
const MyComponent: React.FC = () => {
  return <div>Hello World</div>;
};

// Component with props
interface Props {
  name: string;
  age?: number;
}

const Greeting: React.FC<Props> = ({ name, age }) => {
  return <div>Hello {name}, {age && `you are ${age} years old`}</div>;
};
```

### Hooks

```typescript
import { useState, useEffect, useRef } from 'react';

// useState
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

// useRef
const inputRef = useRef<HTMLInputElement>(null);

// useEffect
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, [dependencies]);
```

**[See Full React Types Cheatsheet →](#)**

---

## Redux Types Cheatsheet

### Store Setup with Redux Toolkit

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

**[See Full Redux Types Cheatsheet →](#)**

---

## Configuration

### TypeScript Configuration (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

---

## Recipes

Common patterns and solutions for real-world scenarios.

- **[Async Actions with Thunks](#)**
- **[Form Handling](#)**
- **[API Integration](#)**
- **[Error Boundaries](#)**
- **[Context API with TypeScript](#)**
- **[Testing Components](#)**

---

## Ecosystem

Recommended libraries and tools that work well with React, Redux, and TypeScript:

- **[Redux Toolkit](https://redux-toolkit.js.org/)** - Official Redux toolset
- **[React Router](https://reactrouter.com/)** - Routing library
- **[Formik](https://formik.org/)** - Form management
- **[React Query](https://tanstack.com/query)** - Data fetching and caching
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation

---

## FAQ

### Should I use React.FC?

While `React.FC` is convenient, it has some drawbacks. Modern practice often prefers explicit typing:

```typescript
// Modern approach
interface Props {
  name: string;
}

function MyComponent({ name }: Props) {
  return <div>{name}</div>;
}
```

### How do I type Redux actions?

Use Redux Toolkit's `createSlice` for automatic type inference:

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**[Contributing Guidelines →](CONTRIBUTING.md)**

---

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

---

## Support

If you find this guide helpful, please consider:

- ⭐ Starring the repository
- 🐦 Sharing on social media
- 💬 Joining the discussion on [Gitter](https://gitter.im/react-redux-typescript-guide/Lobby)
- ☕ [Buying me a coffee](https://www.buymeacoffee.com/piotrwitek)

---

**Happy coding with React, Redux, and TypeScript! 🚀**
