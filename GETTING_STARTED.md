# Getting Started with React Redux TypeScript Guide

## Quick Start

### Prerequisites
- Node.js 14+ and npm/yarn
- Basic knowledge of React, Redux, and TypeScript
- A code editor (VS Code recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/piotrwitek/react-redux-typescript-guide.git
cd react-redux-typescript-guide

# Install dependencies
npm install
# or
yarn install
```

### Project Structure

```
react-redux-typescript-guide/
├── docs/                    # Documentation files
├── examples/                # Code examples
│   ├── actions/
│   ├── reducers/
│   ├── selectors/
│   ├── components/
│   └── middleware/
├── src/                     # Source code
├── tests/                   # Test files
├── MOTIVATION.md            # Why this guide exists
├── GETTING_STARTED.md       # This file
└── README.md                # Main documentation
```

## How to Use This Guide

### 1. **Read the Motivation**
Start with `MOTIVATION.md` to understand why TypeScript with React and Redux matters.

### 2. **Follow the Examples**
Examples are organized by topic:
- **Actions**: Learn how to type Redux actions
- **Reducers**: Understand reducer typing patterns
- **Selectors**: Create type-safe selectors
- **Components**: Connect components to Redux with types
- **Middleware**: Implement typed middleware

### 3. **Study Real-World Patterns**
Each section includes:
- Basic examples
- Advanced patterns
- Common mistakes
- Best practices

### 4. **Reference the API**
Use the comprehensive API reference for:
- Type definitions
- Helper functions
- Utility types

## Learning Path

### Beginner
1. TypeScript Basics
2. Redux Fundamentals
3. Basic Action Typing
4. Simple Reducer Typing
5. Component Connection

### Intermediate
1. Advanced Action Patterns
2. Reducer Composition
3. Selector Patterns
4. Middleware Typing
5. Testing Strategies

### Advanced
1. Custom Hooks
2. Performance Optimization
3. Complex State Shapes
4. Advanced Middleware
5. Type Inference Techniques

## Common Tasks

### Creating a Typed Action

```typescript
// See examples/actions/basic.ts
import { createAction } from '@reduxjs/toolkit';

const increment = createAction<number>('counter/increment');
```

### Creating a Typed Reducer

```typescript
// See examples/reducers/basic.ts
import { createReducer } from '@reduxjs/toolkit';

const counterReducer = createReducer(0, (builder) => {
  builder.addCase(increment, (state, action) => state + action.payload);
});
```

### Creating a Typed Selector

```typescript
// See examples/selectors/basic.ts
import { createSelector } from '@reduxjs/toolkit';

const selectCount = (state: RootState) => state.counter;
```

### Connecting a Component

```typescript
// See examples/components/basic.tsx
import { useSelector, useDispatch } from 'react-redux';

const Counter: React.FC = () => {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment(1))}>+</button>
    </div>
  );
};
```

## Running Examples

```bash
# Run all examples
npm run examples

# Run specific example
npm run example:actions
npm run example:reducers
npm run example:selectors
npm run example:components
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## Troubleshooting

### TypeScript Errors

**Problem**: "Cannot find module" errors
**Solution**: Ensure `tsconfig.json` has correct `baseUrl` and `paths` configuration

**Problem**: Redux types not recognized
**Solution**: Install `@types/react-redux` and ensure proper imports

### Redux Issues

**Problem**: State not updating
**Solution**: Ensure reducers are pure functions and return new state objects

**Problem**: Selectors not memoizing
**Solution**: Use `createSelector` from Redux Toolkit for memoization

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Documentation](https://redux.js.org/)
- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React-Redux Hooks API](https://react-redux.js.org/api/hooks)

## Contributing

Found an issue or want to improve the guide?

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Next Steps

- Read the [main README](./README.md) for comprehensive documentation
- Explore the [examples](./examples/) directory
- Check out [best practices](./docs/best-practices.md)
- Review [common patterns](./docs/patterns.md)

## Support

For questions or issues:
1. Check existing [GitHub Issues](https://github.com/piotrwitek/react-redux-typescript-guide/issues)
2. Review the [FAQ](./docs/faq.md)
3. Create a new issue with detailed information

Happy learning!
