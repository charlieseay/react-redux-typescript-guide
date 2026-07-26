import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createAsyncReducer } from './async-data-reducer';
import { RemoteData } from './async-data-adt';

// Example state shape
interface User {
  id: string;
  name: string;
  email: string;
}

interface RootState {
  user: RemoteData<Error, User>;
}

const rootReducer = combineReducers<RootState>({
  user: createAsyncReducer<User>(),
});

export type { RootState };

export const store = createStore(rootReducer, applyMiddleware(thunk));
