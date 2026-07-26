import { createStore, combineReducers, applyMiddleware, Middleware } from 'redux';
import thunk from 'redux-thunk';
import { asyncDataReducer, AsyncDataState } from './async-data-reducer';

export interface RootState {
  asyncData: AsyncDataState<any>;
}

const rootReducer = combineReducers<RootState>({
  asyncData: asyncDataReducer,
});

const middleware: Middleware[] = [thunk];

if (process.env.NODE_ENV === 'development') {
  // Add redux-logger or other dev middleware here
}

export const store = createStore(rootReducer, applyMiddleware(...middleware));

export type AppDispatch = typeof store.dispatch;
