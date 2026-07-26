import { createStore, combineReducers, applyMiddleware, Dispatch } from 'redux';
import thunk from 'redux-thunk';
import { AsyncData } from './async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from './async-data-reducer';

// Example: User data async state
interface User {
  id: number;
  name: string;
  email: string;
}

interface AppState {
  users: AsyncData<User[], string>;
}

const rootReducer = combineReducers<AppState, AsyncDataAction<any, string>>({
  users: createAsyncDataReducer<User[], string>(AsyncData.notAsked()),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = Dispatch<AsyncDataAction<any, string>>;

export const store = createStore(rootReducer, applyMiddleware(thunk));
