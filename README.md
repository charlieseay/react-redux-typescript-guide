# React Redux TypeScript Guide

"Complete guide to static typing in React & Redux apps using TypeScript."

[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

> _[The Mighty Tutorial](https://github.com/piotrwitek/typesafe-actions#behold-the-mighty-tutorial) for `typesafe-actions` is now live!_

## 📖 Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [Redux Types Cheatsheet](#redux-types-cheatsheet)
- [Configuration & Dev Tools](#configuration--dev-tools)
- [Recipes](#recipes)
- [Tutorials & Articles](#tutorials--articles)
- [Contributors](#contributors)

---

## Motivation & How to Use This Guide

### 🎯 Why This Guide?

Combining React, Redux, and TypeScript can be challenging. This guide provides:

- **Type-safe patterns** for React components and Redux stores
- **Best practices** to reduce boilerplate while maintaining safety
- **Real-world examples** you can use in production
- **Progressive learning** from basics to advanced patterns

**👉 [Read the full motivation](./docs/motivation.md)**

### 📚 How to Use This Guide

Whether you're a beginner or advanced user, this guide has you covered:

- **Beginners**: Start with React Types, then move to Redux Types
- **Intermediate**: Jump to specific sections you need
- **Advanced**: Explore advanced patterns and contribute your own!

**👉 [Read the complete usage guide](./docs/how-to-use.md)**

### Quick Start

```bash
# Create a new TypeScript React app
npx create-react-app my-app --template typescript

# Install Redux dependencies
npm install redux react-redux @reduxjs/toolkit
npm install --save-dev @types/react-redux
```

**👉 [See detailed setup instructions](./docs/how-to-use.md#setting-up-your-project)**

---

## React Types Cheatsheet

### Function Components

```typescript
type Props = {
  label: string;
  count: number;
};

const MyComponent: React.FC<Props> = ({ label, count }) => {
  return <div>{label}: {count}</div>;
};
```

[... rest of the existing React Types content ...]

---

## Redux Types Cheatsheet

[... existing Redux Types content ...]

---

## Configuration & Dev Tools

[... existing configuration content ...]

---

## Recipes

[... existing recipes content ...]

---

## Tutorials & Articles

[... existing tutorials content ...]

---

## Contributors

Thanks goes to these wonderful people ([emoji key](https://github.com/kentcdodds/all-contributors#emoji-key)):

[... existing contributors content ...]

---

MIT License

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com> (http://piotrwitek.github.io)
