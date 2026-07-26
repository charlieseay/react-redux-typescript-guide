# React & Redux in TypeScript - Complete Guide

"This guide is a **living compendium** documenting the most important patterns and recipes on how to use **React** (and its Ecosystem) in a **functional style** using **TypeScript**. It will help you make your code **completely type-safe** while focusing on **inferring the types from implementation** so there is less noise coming from excessive type annotations and it's easier to write and maintain correct types in the long run."

[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

> _[The Mighty Tutorial](https://github.com/piotrwitek/typesafe-actions#behold-the-mighty-tutorial) for completely typesafe Redux Architecture_ :book:

### **Now updated to support TypeScript v4.9+** :tada:

---

## Motivation & How to Use This Guide

### 📖 [Read the Motivation](docs/motivation.md)
Understand why this guide exists and how TypeScript improves React and Redux development.

### 📚 [How to Use This Guide](docs/how-to-use.md)
Learn the best way to navigate and learn from this guide, whether you're new to TypeScript or an experienced developer.

---

## Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [Goals](#goals)
- [Playground Project](#playground-project)
- [Contributing Guide](#contributing-guide)
- [Sponsor](#sponsor)

## React Types Cheatsheet

- [React Types Cheatsheet](./docs/markdown/react-types.md) - types for React, including component types, event types, and more

## Redux Types Cheatsheet  

- [Redux Types Cheatsheet](./docs/markdown/redux-types.md) - types for Redux, including action types, reducer types, and store types

## Recipes

- [General Tips](./docs/markdown/general-tips.md)
- [React](./docs/markdown/react.md)
- [Redux](./docs/markdown/redux.md)
- [Async Flow](./docs/markdown/async-flow.md)
- [Testing](./docs/markdown/testing.md)

---

## Goals

- Complete type safety (with [`--strict`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) flag) without losing type information downstream through all the layers of our application (e.g. no type assertions or hacking with `any` type)
- Make type annotations concise by leveraging [Type Inference](https://www.typescriptlang.org/docs/handbook/type-inference.html)
- Reduce repetition and complexity of types with [Advanced Types](https://www.typescriptlang.org/docs/handbook/advanced-types.html) features

## Playground Project

Check out the [Playground Project](https://github.com/piotrwitek/react-redux-typescript-guide/tree/master/playground) to see the guide examples in action.

## Contributing Guide

We are open for contributions. If you're planning to contribute please make sure to read the contributing guide: [CONTRIBUTING.md](/CONTRIBUTING.md)

## Sponsor

This is an open-source project created in my free time. If you find it useful, please consider sponsoring:

[![Sponsor](https://img.shields.io/badge/Sponsor-%E2%9D%A4-red?logo=GitHub)](https://github.com/sponsors/piotrwitek)

---

MIT License

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com> (http://piotrwitek.github.io)

[Full License Text](./LICENSE)