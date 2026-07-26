# Getting Started with React Redux TypeScript Guide

## Quick Start

This guide is organized into sections that build upon each other. You can:

### Option 1: Learn Sequentially
Start from the beginning and work through each section. This approach is best if you're new to Redux or TypeScript.

```
1. Start with Basics
2. Learn Actions
3. Learn Reducers
4. Learn Selectors
5. Learn Advanced Patterns
```

### Option 2: Jump to Your Use Case
If you're already familiar with Redux or TypeScript, jump to the section you need:

- **Actions & Action Creators** - If you need to type Redux actions
- **Reducers** - If you need type-safe reducer patterns
- **Selectors** - If you need to type selectors and memoization
- **Middleware** - If you're working with custom middleware
- **React Integration** - If you're using hooks with Redux

### Option 3: Search for Solutions
Use the table of contents to find specific problems you're trying to solve.

## How to Use Code Examples

All code examples in this guide are:
- **Complete and runnable** - Not pseudocode
- **Type-safe** - Fully typed with TypeScript
- **Production-ready** - Used in real applications
- **Copy-paste friendly** - Ready to use in your project

### Example Structure

Each example follows this pattern:

```typescript
// ✅ CORRECT - Type-safe approach
// Explanation of why this is correct

// ❌ INCORRECT - Common mistake
// Explanation of why this is wrong
```

## Prerequisites

Before using this guide, you should have:

- Basic knowledge of React
- Basic knowledge of Redux
- Basic knowledge of TypeScript
- Node.js and npm/yarn installed

## Setting Up Your Project

### Installation

```bash
npm install react redux react-redux typescript
# or
yarn add react redux react-redux typescript
```

### TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  }
}
```

## Common Patterns

### Pattern 1: Typed Actions

```typescript
type Action = 
  | { type: 'INCREMENT'; payload: number }
  | { type: 'DECREMENT'; payload: number }
  | { type: 'RESET' };

const reducer = (state: number = 0, action: Action): number => {
  switch (action.type) {
    case 'INCREMENT':
      return state + action.payload;
    case 'DECREMENT':
      return state - action.payload;
    case 'RESET':
      return 0;
    default:
      return state;
  }
};
```

### Pattern 2: Action Creators

```typescript
const increment = (payload: number) => ({
  type: 'INCREMENT' as const,
  payload,
});

const decrement = (payload: number) => ({
  type: 'DECREMENT' as const,
  payload,
});

const reset = () => ({
  type: 'RESET' as const,
});
```

### Pattern 3: Typed Selectors

```typescript
type State = {
  counter: number;
};

const selectCounter = (state: State): number => state.counter;
const selectCounterDoubled = (state: State): number => state.counter * 2;
```

## Troubleshooting

### Issue: Type errors in reducers
**Solution:** Ensure your action type is a discriminated union and use `as const` for action types.

### Issue: Selector types are too loose
**Solution:** Explicitly type selector parameters and return values.

### Issue: Middleware types are complex
**Solution:** Use helper types from `redux` package and `react-redux`.

## Next Steps

1. Read the **Motivation** section to understand the guide's purpose
2. Choose your learning path (sequential or targeted)
3. Work through examples in your own project
4. Refer back to sections as needed
5. Contribute improvements and examples

## Resources

- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [React Documentation](https://react.dev/)
- [React-Redux Documentation](https://react-redux.js.org/)

## Contributing

Found an issue or have a better example? Contributions are welcome!

Please ensure:
- Code examples are complete and runnable
- All code is properly typed
- Examples follow the guide's conventions
- Explanations are clear and concise
