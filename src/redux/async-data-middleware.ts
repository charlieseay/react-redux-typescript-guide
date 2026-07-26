import { Middleware, MiddlewareAPI, Dispatch, AnyAction } from 'redux';
import { AsyncData } from './async-data-adt';

export interface AsyncThunkAction<T, E = string> extends AnyAction {
  payload?: {
    promise: Promise<T>;
    onSuccess?: (data: T) => void;
    onFailure?: (error: E) => void;
  };
}

export const createAsyncDataMiddleware = <T, E = string>(): Middleware => {
  return (store: MiddlewareAPI) => (next: Dispatch) => (action: AsyncThunkAction<T, E>) => {
    if (action.type && action.type.includes('ASYNC_THUNK') && action.payload?.promise) {
      const { promise, onSuccess, onFailure } = action.payload;

      next({
        type: action.type.replace('ASYNC_THUNK', 'FETCH_REQUEST'),
      });

      promise
        .then((data: T) => {
          next({
            type: action.type.replace('ASYNC_THUNK', 'FETCH_SUCCESS'),
            payload: data,
          });
          if (onSuccess) {
            onSuccess(data);
          }
        })
        .catch((error: E) => {
          const errorPayload = error instanceof Error ? error.message : error;
          next({
            type: action.type.replace('ASYNC_THUNK', 'FETCH_FAILURE'),
            payload: errorPayload,
          });
          if (onFailure) {
            onFailure(errorPayload as E);
          }
        });
    } else {
      next(action);
    }
  };
};
