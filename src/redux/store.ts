import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createAsyncDataReducer, AsyncDataState } from './async-data-reducer';
import { RemoteData, notAsked } from './async-data-adt';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  message: string;
  code: number;
}

export interface RootState {
  users: AsyncDataState<ApiError, User[]>;
}

const usersReducer = createAsyncDataReducer<ApiError, User[]>(notAsked());

const rootReducer = combineReducers<RootState>({
  users: usersReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
