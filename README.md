# React & Redux in TypeScript - Complete Guide

_"This guide is a **living compendium** documenting the most important patterns and recipes on how to use **React** (and its Ecosystem) in a **functional style** using **TypeScript**. It will help you make your code **completely type-safe** while focusing on **inferring the types from implementation** so there is less noise coming from excessive type annotations and it's easier to write and maintain correct types in the long run."_

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

> _The guide is updated to support **TypeScript v4.9+**, **React v18+** and **Redux v4.2+** (including **Redux Toolkit v1.9+**)_

### **What's new?**

:tada: _Now updated to support **TypeScript v4.9+**_ :tada:  
:computer: _Updated with **React Hooks** and **Redux Hooks** patterns_ :computer:  
:book: _Added **Motivation** and **How to Use This Guide** sections_ :book:

## Goals

- Complete type safety (with [`--strict`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) flag) without losing type information downstream through all the layers of our application (e.g. no type assertions or hacking with `any` type)
- Make type annotations concise by leveraging [Type Inference](https://www.typescriptlang.org/docs/handbook/type-inference.html)
- Reduce repetition and complexity of types with [Advanced Types](https://www.typescriptlang.org/docs/handbook/advanced-types.html) features

## Motivation & How to Use

- **[Motivation](docs/motivation.md)** - Why this guide exists and what problems it solves
- **[How to Use This Guide](docs/how-to-use.md)** - How to navigate and get the most out of this guide

## Table of Contents

- [Installation](#installation)
- [React Types Cheatsheet](#react-types-cheatsheet)
- React
  - [Function Components](./README.md#function-components)
  - [Class Components](./README.md#class-components)
  - [Generic Components](./README.md#generic-components)
  - [Render Props](./README.md#render-props)
  - [Higher-Order Components](./README.md#higher-order-components)
  - [Redux Connected Components](./README.md#redux-connected-components)
  - [Hooks](./README.md#hooks)
- Redux
  - [Action Creators](./README.md#action-creators)
  - [Reducers](./README.md#reducers)
  - [Store Configuration](./README.md#store-configuration)
  - [Redux Toolkit](./README.md#redux-toolkit)
- [Testing](./README.md#testing)
- [Recipes](./README.md#recipes)
- [Ecosystem](./README.md#ecosystem)
- [Tutorials](./README.md#tutorials)
- [Contributors](./README.md#contributors)

---

## Installation

### React & Redux

```bash
npm i react react-dom redux react-redux
```

### TypeScript

```bash
npm i -D typescript
```

### Type Definitions

```bash
npm i -D @types/react @types/react-dom @types/react-redux
```

### Redux Toolkit (Recommended)

```bash
npm i @reduxjs/toolkit
```

"react-redux-typescript-guide" is a community-maintained guide. For the official Redux documentation with TypeScript, visit [Redux Toolkit TypeScript Quick Start](https://redux-toolkit.js.org/tutorials/typescript).

---

## React Types Cheatsheet

### `React.FC<Props>` | `React.FunctionComponent<Props>`

Type representing a functional component

```tsx
const MyComponent: React.FC<Props> = ...
```

### `React.Component<Props, State>`

Type representing a class component

```tsx
class MyComponent extends React.Component<Props, State> { ...
```

### `React.ComponentType<Props>`

Type representing union of class and function components

```tsx
const withState = (WrappedComponent: React.ComponentType<Props>) => { ...
```

### `React.ComponentProps<typeof XXX>`

Gets Props type of a component

```tsx
type MyComponentProps = React.ComponentProps<typeof MyComponent>;
```

### `React.ReactElement` | `JSX.Element`

Type representing a React Element

```tsx
const element: React.ReactElement = <div />;
```

### `React.ReactNode`

Type representing any possible type of React node (element, string, number, portal, etc.)

```tsx
const node: React.ReactNode = 'text';
```

### `React.CSSProperties`

Type representing style object in JSX

```tsx
const styles: React.CSSProperties = { color: 'red' };
```

### `React.HTMLProps<HTMLXXXElement>`

Type representing HTML attributes of a specific HTML element

```tsx
const props: React.HTMLProps<HTMLDivElement> = { className: 'container' };
```

### `React.ReactEventHandler<HTMLXXXElement>`

Type representing generic event handler

```tsx
const handleChange: React.ReactEventHandler<HTMLInputElement> = (e) => { ...
```

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

For major changes, please open an issue first to discuss what you would like to change.

---

## License

MIT License

Copyright (c) 2017 Piotr Witek

---

## Acknowledgements

Thanks to all the contributors who have helped make this guide better!

---

**[⬆ back to top](#table-of-contents)**