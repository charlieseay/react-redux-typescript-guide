import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createAsyncDataReducer, AsyncDataState } from './async-data-reducer';
import { RemoteData, notAsked } from './async-data-adt';

// Example: Users state
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AppError {
  code: string;
  message: string;
}

const usersReducer = createAsyncDataReducer<AppError, User[]>(notAsked());

const rootReducer = combineReducers({
  users: usersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
