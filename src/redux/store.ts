import { createStore, combineReducers, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { userReducer } from './user/reducer';
import { userSaga } from './user/sagas';
import { UserState } from './user/types';

export interface RootState {
  user: UserState;
}

const rootReducer = combineReducers<RootState>({
  user: userReducer,
});

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(userSaga);

export default store;
