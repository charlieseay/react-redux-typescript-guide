import { Middleware, AnyAction } from 'redux';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
} from './async-data-reducer';

export interface AsyncDataThunkAction<E, A> {
  type: 'ASYNC_DATA_THUNK';
  payload: () => Promise<A>;
  onError?: (error: unknown) => E;
}

export const isAsyncDataThunkAction = (action: AnyAction): action is AsyncDataThunkAction<any, any> =>
  action.type === 'ASYNC_DATA_THUNK';

// Middleware for handling async data operations
export const createAsyncDataMiddleware = (): Middleware => (store) => (next) => (
  action: AnyAction
) => {
  if (!isAsyncDataThunkAction(action)) {
    return next(action);
  }

  store.dispatch(asyncDataRequest());

  return action
    .payload()
    .then((data) => {
      store.dispatch(asyncDataSuccess(data));
      return data;
    })
    .catch((error: unknown) => {
      const processedError = action.onError ? action.onError(error) : error;
      store.dispatch(asyncDataFailure(processedError));
      throw error;
    });
};

// Helper to create async data thunk actions
export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  onError?: (error: unknown) => E
): AsyncDataThunkAction<E, A> => ({
  type: 'ASYNC_DATA_THUNK',
  payload: asyncFn,
  onError,
});
