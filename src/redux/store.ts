import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

export type RootState = ReturnType<typeof rootReducer>;

const rootReducer = combineReducers({});

export const store = createStore(rootReducer, applyMiddleware(thunk));
