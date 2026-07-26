# Frequently Asked Questions

## General Questions

### Q: Do I need to know Redux before using this guide?

**A:** Basic Redux knowledge is helpful but not required. The guide covers Redux patterns with TypeScript from the ground up. However, understanding Redux fundamentals (actions, reducers, store) will help you progress faster.

### Q: Which version of TypeScript should I use?

**A:** We recommend TypeScript 4.0 or higher. The guide uses features available in TypeScript 4.x, but most examples work with TypeScript 3.8+.

### Q: Should I use Redux Toolkit or traditional Redux?

**A:** We strongly recommend Redux Toolkit. It provides better TypeScript support, reduces boilerplate, and follows current best practices. The guide covers both approaches but emphasizes Redux Toolkit.

## TypeScript Questions

### Q: How do I type React component props?

**A:** Use interface or type definitions:

```typescript
interface Props {
  name: string;
  age?: number;
}

const MyComponent: React.FC<Props> = ({ name, age }) => {
  return <div>{name}</div>;
};
```

### Q: What's the difference between `interface` and `type`?

**A:** Both work for most cases. Use `interface` for object shapes that might be extended, and `type` for unions, intersections, or primitive aliases. See the [TypeScript section](../README.md#types-vs-interfaces) for details.

### Q: How do I type Redux actions?

**A:** Use discriminated unions with `as const`:

```typescript
const addTodo = (text: string) => ({
  type: 'ADD_TODO' as const,
  payload: text
});

type TodoAction = ReturnType<typeof addTodo>;
```

## Redux Questions

### Q: How do I type the Redux store?

**A:** Use `ReturnType` with your root reducer:

```typescript
const rootReducer = combineReducers({
  todos: todosReducer,
  user: userReducer
});

export type RootState = ReturnType<typeof rootReducer>;
```

### Q: How do I type `useSelector`?

**A:** Create a typed version:

```typescript
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { RootState } from './store';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Q: Should I use `connect` or hooks?

**A:** Use hooks (`useSelector`, `useDispatch`) for new code. They provide better TypeScript support and are more concise. The `connect` HOC is still valid for existing code.

## React Questions

### Q: How do I type React hooks?

**A:** TypeScript usually infers hook types, but you can be explicit:

```typescript
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);
```

### Q: How do I type event handlers?

**A:** Use React's event types:

```typescript
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  // ...
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  // ...
};
```

### Q: How do I type refs?

**A:** Use `useRef` with the element type:

```typescript
const inputRef = useRef<HTMLInputElement>(null);
```

## Common Issues

### Q: I'm getting "Type 'X' is not assignable to type 'Y'"

**A:** This usually means:
1. Your types don't match - check the expected vs actual types
2. You're missing a property - ensure all required properties are provided
3. You need a type assertion - use `as` carefully when you know better than TypeScript

### Q: TypeScript is too strict, can I disable it?

**A:** While you can use `any` or `@ts-ignore`, this defeats the purpose. Instead:
1. Learn the proper type definitions
2. Use type guards for runtime checks
3. Gradually improve types rather than disabling them

### Q: My IDE is slow with TypeScript

**A:** Try:
1. Updating to the latest TypeScript version
2. Excluding `node_modules` from TypeScript checking
3. Using project references for large codebases
4. Increasing IDE memory allocation

## Best Practices

### Q: Should I use `React.FC` or regular functions?

**A:** Both are valid. `React.FC` is more explicit but adds implicit `children`. Choose based on team preference:

```typescript
// With React.FC
const Component: React.FC<Props> = (props) => { };

// Without React.FC
const Component = (props: Props): JSX.Element => { };
```

### Q: How strict should my TypeScript config be?

**A:** Start with:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

### Q: Should I type everything explicitly?

**A:** No. Let TypeScript infer when possible:
- ✅ Type function parameters and return types
- ✅ Type component props
- ❌ Don't type obvious inferences like `const x = 5`

## Migration Questions

### Q: How do I migrate a JavaScript project to TypeScript?

**A:** Gradually:
1. Add TypeScript to your project
2. Rename files from `.js` to `.tsx`/`.ts` one at a time
3. Fix type errors incrementally
4. Use `any` temporarily, then improve types

### Q: Can I use JavaScript and TypeScript together?

**A:** Yes! TypeScript supports JavaScript files. Use `allowJs: true` in your config.

## Contributing

### Q: How can I contribute to this guide?

**A:** See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines. Contributions are welcome!

### Q: I found an error, what should I do?

**A:** Open an issue on GitHub with:
1. Description of the error
2. Location in the guide
3. Suggested correction (if any)

---

**Still have questions?** Open a [Discussion](https://github.com/piotrwitek/react-redux-typescript-guide/discussions) or [Issue](https://github.com/piotrwitek/react-redux-typescript-guide/issues).

[← How to Use](./how-to-use.md) | [Back to Main Guide](../README.md)