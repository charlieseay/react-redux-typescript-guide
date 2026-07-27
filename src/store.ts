import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { userReducer } from './examples/user-example';
import { AsyncData, asyncData } from './redux/async-data-adt';

export interface RootState {
  user: {
    user: AsyncData<any, any>;
  };
}

const rootReducer = combineReducers({
  user: (state = { user: asyncData.notAsked() }, action) => ({
    user: userReducer(state.user, action),
  }),
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
