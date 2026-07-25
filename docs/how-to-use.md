# How to Use This Guide

## Getting Started

This guide is organized to help you learn progressively, but you can also jump to specific sections based on your needs.

### For Beginners

If you're new to React, Redux, or TypeScript:

1. Start with the **React & TypeScript** section to understand component typing
2. Move to **Redux & TypeScript** for state management patterns
3. Explore **Hooks** for modern React patterns
4. Check **Recipes** for common use cases

### For Experienced Developers

If you're already familiar with these technologies:

- Use the **Table of Contents** to jump to specific topics
- Browse **Recipes** for quick solutions to common problems
- Check **Advanced** sections for optimization techniques
- Review **Best Practices** to align with recommended patterns

## Guide Structure

### 📚 Main Sections

1. **React & TypeScript**
   - Component typing (functional and class components)
   - Props and state
   - Event handling
   - Refs and context

2. **Redux & TypeScript**
   - Actions and action creators
   - Reducers
   - Store configuration
   - Selectors
   - Middleware

3. **Hooks**
   - useState, useEffect, useContext
   - useReducer, useCallback, useMemo
   - Custom hooks
   - Hooks with Redux

4. **Recipes**
   - Common patterns and solutions
   - Real-world examples
   - Migration guides

### 💡 Code Examples

All code examples in this guide:

- Are **production-ready** and tested
- Include **type annotations** with explanations
- Show **both the problem and solution**
- Can be **copied directly** into your project

### 🎯 Conventions

Throughout this guide:

- ✅ Indicates recommended approaches
- ❌ Indicates anti-patterns to avoid
- 💡 Highlights tips and insights
- ⚠️ Warns about potential issues

## Navigation

### Quick Access

- **Search**: Use your browser's search (Ctrl/Cmd + F) to find specific topics
- **Links**: Click section headers to get direct links you can bookmark
- **Table of Contents**: Use the main README for a complete overview

### Reading Order

While you can read sections independently, we recommend this order for comprehensive learning:

```
1. Motivation (why this guide exists)
2. How to Use (you are here)
3. React Components
4. React Hooks
5. Redux Basics
6. Redux Advanced
7. Recipes & Patterns
```

## Code Setup

### Prerequisites

To use the examples in this guide, ensure you have:

```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-redux": "^8.0.0",
    "redux": "^4.2.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^18.0.0",
    "@types/react-redux": "^7.1.0"
  }
}
```

### TypeScript Configuration

Recommended `tsconfig.json` settings:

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
    "forceConsistentCasingInFileNames": true
  }
}
```

## Contributing

This guide is open source and welcomes contributions:

- **Found an error?** Open an issue
- **Have a better example?** Submit a pull request
- **Want to add a recipe?** We'd love to see it
- **Unclear explanation?** Let us know how to improve

## Getting Help

If you're stuck:

1. **Check the Recipes section** for your specific use case
2. **Review the examples** - they often contain inline comments with explanations
3. **Open an issue** on GitHub with your question
4. **Join the discussion** in existing issues and pull requests

## Staying Updated

This guide is actively maintained:

- **Watch the repository** for updates
- **Check the changelog** for new content
- **Follow releases** for major updates

## Next Steps

Ready to dive in?

- [Start with React & TypeScript basics →](../README.md#react---type-definitions-cheatsheet)
- [Jump to Redux patterns →](../README.md#redux---type-definitions-cheatsheet)
- [Explore Hooks →](../README.md#react-hooks)
- [Browse Recipes →](../README.md#recipes)

---

[← Motivation](./motivation.md) | [Back to Main Guide](../README.md)