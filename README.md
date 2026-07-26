# React Redux TypeScript Guide

> A comprehensive guide to using React, Redux, and TypeScript together

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-5.0+-764abc.svg)](https://redux.js.org/)

## 📖 About This Guide

This guide provides practical, production-ready patterns for building React applications with Redux and TypeScript. Whether you're starting a new project or adding TypeScript to an existing one, you'll find examples and best practices to help you write type-safe, maintainable code.

### 🎯 [Read the Motivation](docs/motivation.md)

Learn why this guide exists and how it can help you build better applications.

### 📚 [How to Use This Guide](docs/how-to-use.md)

Get the most out of this resource with our comprehensive usage guide.

## Table of Contents

- [Motivation](docs/motivation.md) - Why use this guide?
- [How to Use](docs/how-to-use.md) - Getting started and navigation tips
- Installation & Setup
- React Components
  - Functional Components
  - Class Components
  - Component Props
  - Component State
- Redux Patterns
  - Actions
  - Reducers
  - Store
  - Selectors
- Connected Components
- Hooks
  - useState
  - useEffect
  - useSelector
  - useDispatch
  - Custom Hooks
- Advanced Patterns
  - Higher-Order Components
  - Render Props
  - Generic Components
- Middleware
- Testing
- Best Practices

## Quick Start

```bash
# Install dependencies
npm install react redux react-redux @reduxjs/toolkit
npm install -D typescript @types/react @types/react-redux

# Initialize TypeScript
npx tsc --init
```

## Example: Type-Safe Redux Component

```typescript
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';

interface TodoProps {
  id: number;
}

const TodoItem: React.FC<TodoProps> = ({ id }) => {
  const todo = useSelector((state: RootState) => 
    state.todos.find(t => t.id === id)
  );
  const dispatch = useDispatch<AppDispatch>();

  if (!todo) return null;

  return (
    <div>
      <span>{todo.text}</span>
      <button onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: id })}>
        Toggle
      </button>
    </div>
  );
};

export default TodoItem;
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Resources

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## License

MIT © [Piotr Witek](https://github.com/piotrwitek)

## Support

If you find this guide helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting issues
- 📝 Contributing improvements
- 📢 Sharing with others

---

**[Start Learning →](docs/how-to-use.md)**
