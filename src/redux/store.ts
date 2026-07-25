import { createStore, combineReducers, applyMiddleware, Middleware } from 'redux';
import { asyncDataMiddleware } from './async-data-middleware';

// Example usage - replace with your actual reducers
const rootReducer = combineReducers({
  // Add your reducers here
});

export type RootState = ReturnType<typeof rootReducer>;

const middleware: Middleware[] = [asyncDataMiddleware];

export const store = createStore(
  rootReducer,
  applyMiddleware(...middleware)
);
