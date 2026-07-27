import { Middleware, AnyAction } from 'redux';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
} from './actions';

/**
 * Async data middleware for handling async operations
 * Usage: dispatch(asyncDataThunk(key, asyncFn))
 */
export interface AsyncDataThunkAction<A> {
  type: 'ASYNC_DATA_THUNK';
  payload: {
    key: string;
    asyncFn: () => Promise<A>;
  };
}

export const asyncDataThunk = <A>(
  key: string,
  asyncFn: () => Promise<A>
): AsyncDataThunkAction<A> => ({
  type: 'ASYNC_DATA_THUNK',
  payload: { key, asyncFn },
});

/**
 * Middleware to handle async data thunks
 */
export const asyncDataMiddleware: Middleware = (store) => (next) => (action: AnyAction) => {
  if (action.type === 'ASYNC_DATA_THUNK') {
    const { key, asyncFn } = action.payload;

    // Dispatch loading action
    store.dispatch(asyncDataRequest(key));

    // Execute async function
    asyncFn()
      .then((data) => {
        // Dispatch success action
        store.dispatch(asyncDataSuccess(key, data));
      })
      .catch((error) => {
        // Dispatch failure action
        const err = error instanceof Error ? error : new Error(String(error));
        store.dispatch(asyncDataFailure(key, err));
      });

    return;
  }

  return next(action);
};
