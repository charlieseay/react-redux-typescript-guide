import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createAsyncDataReducer } from './async-data-reducer';
import { notAsked } from './async-data-adt';

export interface AppState {
  users: ReturnType<ReturnType<typeof createAsyncDataReducer>>;
  posts: ReturnType<ReturnType<typeof createAsyncDataReducer>>;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
}

interface ApiError {
  message: string;
  code: number;
}

const usersReducer = createAsyncDataReducer<ApiError, User[]>(notAsked());
const postsReducer = createAsyncDataReducer<ApiError, Post[]>(notAsked());

const rootReducer = combineReducers({
  users: usersReducer,
  posts: postsReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
