import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createAsyncReducer } from './async-data-reducer';
import { RemoteData, notAsked } from './async-data-adt';

// Example data types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  userId: number;
}

// Root state
export interface RootState {
  users: RemoteData<Error, User[]>;
  posts: RemoteData<Error, Post[]>;
  currentUser: RemoteData<Error, User>;
}

// Reducers
const usersReducer = createAsyncReducer<User[]>(notAsked());
const postsReducer = createAsyncReducer<Post[]>(notAsked());
const currentUserReducer = createAsyncReducer<User>(notAsked());

const rootReducer = combineReducers<RootState>({
  users: usersReducer,
  posts: postsReducer,
  currentUser: currentUserReducer,
});

// Store
export const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);
