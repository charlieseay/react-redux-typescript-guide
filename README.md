# React & Redux in TypeScript - Complete Guide

_"This guide is a **living compendium** documenting the most important patterns and recipes on how to use **React** (and its Ecosystem) in a **functional style** using **TypeScript**. It will help you make your code **completely type-safe** while focusing on **inferring the types from implementation** so there is less noise coming from excessive type annotations and it's easier to write and maintain correct types in the long run."_

[![Join the community on Spectrum](https://withspectrum.github.io/badge/badge.svg)](https://spectrum.chat/react-redux-ts)
[![Join the chat at https://gitter.im/react-redux-typescript-guide/Lobby](https://badges.gitter.im/Join%20Chat.svg)](https://gitter.im/react-redux-typescript-guide/Lobby)

> #### _Found it useful? Want more updates?_ [**Show your support by giving a :star:**](https://github.com/piotrwitek/react-redux-typescript-guide/stargazers)

> _[The Mighty Tutorial](https://github.com/piotrwitek/typesafe-actions#behold-the-mighty-tutorial) for completely typesafe Redux Architecture_ :book:

### **Now updated to support TypeScript v4.9+** :tada:

---

## Motivation & How to Use This Guide

### 📖 [Read the Motivation](docs/motivation.md)
Learn why this guide exists and how it can help you build better React applications with TypeScript.

### 🎯 [How to Use This Guide](docs/how-to-use.md)
Get the most out of this guide whether you're a beginner or an experienced developer.

---

## Table of Contents

- [Motivation & How to Use This Guide](#motivation--how-to-use-this-guide)
- [React Types Cheatsheet](#react-types-cheatsheet)
- [React - Type Definitions Cheatsheet](#react---type-definitions-cheatsheet)
- [Redux - Type Definitions Cheatsheet](#redux---type-definitions-cheatsheet)
- [Configuration & Dev Tools](#configuration--dev-tools)
- [Recipes](#recipes)
- [Tutorials & Articles](#tutorials--articles)
- [Contributors](#contributors)

---

## Goals

- Complete type safety (with [`--strict`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) flag) without losing type information downstream through all the layers of our application (e.g. no type assertions or hacking with `any` type)
- Make type annotations concise by eliminating redundancy in types using advanced TypeScript Language features like **Type Inference** and **Control flow analysis**
- Reduce repetition and complexity of types with TypeScript focused [complementary libraries](#complementary-libraries)

---

## Complementary Libraries

- [**typesafe-actions**](https://github.com/piotrwitek/typesafe-actions) - Typesafe utilities for "action-creators" in Redux / Flux Architecture
- [**utility-types**](https://github.com/piotrwitek/utility-types) - Collection of generic types for TypeScript, complementing built-in mapped types and aliases
- [**react-redux-typescript-scripts**](https://github.com/piotrwitek/react-redux-typescript-scripts) - dev-tools configuration files for React & Redux in TypeScript

---

## Playground Project

[![Build Status](https://semaphoreci.com/api/v1/piotrwitek/react-redux-typescript-guide/branches/master/shields_badge.svg)](https://semaphoreci.com/piotrwitek/react-redux-typescript-guide)

Check out the **Playground Project** located in the `/playground` folder. It contains all the code examples from this guide in a working project.

---

## Contributing Guide

You are welcome to contribute to this guide by creating a pull request. Please read the [CONTRIBUTING.md](CONTRIBUTING.md) for more information.

---

## Sponsor

This is an independent open-source project created by people investing their free time for the benefit of our community.

If you are using it for commercial work, please consider supporting the project by [**becoming a sponsor**](https://github.com/sponsors/piotrwitek).

---

MIT License

Copyright (c) 2017 Piotr Witek <piotrek.witek@gmail.com> (http://piotrwitek.github.io)
