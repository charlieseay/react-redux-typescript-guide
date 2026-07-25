# Quick Reference

## Type Definitions

### RootState
```typescript
type RootState = ReturnType<typeof store.getState>;
```

### AppDispatch
```typescript
type AppDispatch = typeof store.dispatch;
```

## Common Patterns

### Typed useSelector
```typescript
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Typed useDispatch
```typescript
const useAppDispatch = () => useDispatch<AppDispatch>();
```

## Redux Toolkit Helpers

### createAction
```typescript
const actionName = createAction<PayloadType>('namespace/actionName');
```

### createReducer
```typescript
const reducer = createReducer(initialState, (builder) => {
  builder.addCase(action, (state, action) => { /* ... */ });
});
```

### createSlice
```typescript
const slice = createSlice({
  name: 'sliceName',
  initialState,
  reducers: { /* ... */ },
});
```

### createSelector
```typescript
const selector = createSelector(
  [(state: RootState) => state.feature],
  (feature) => feature.value
);
```

## Component Typing

### Functional Component
```typescript
interface Props {
  prop1: string;
  prop2: number;
}

const Component: React.FC<Props> = ({ prop1, prop2 }) => {
  return <div>{prop1}: {prop2}</div>;
};
```

### With Redux Hooks
```typescript
const Component: React.FC = () => {
  const value = useAppSelector(selectValue);
  const dispatch = useAppDispatch();
  
  return <div>{value}</div>;
};
```

## Middleware Typing

```typescript
const middleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  return next(action);
};
```

## Async Thunk

```typescript
const asyncThunk = createAsyncThunk<
  ReturnType,
  ArgType,
  {
    state: RootState;
    dispatch: AppDispatch;
    rejectValue: ErrorType;
  }
>('namespace/thunkName', async (arg, { rejectWithValue }) => {
  try {
    return await api.call(arg);
  } catch (error) {
    return rejectWithValue(error);
  }
});
```
