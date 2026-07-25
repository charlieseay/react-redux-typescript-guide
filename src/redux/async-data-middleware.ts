import { Middleware, MiddlewareAPI, Dispatch, AnyAction } from 'redux';
import { AsyncData } from './async-data-adt';

export interface AsyncDataThunk<T, E = Error> {
  type: 'ASYNC_DATA_THUNK';
  payload: () => Promise<T>;
  onSuccess: (data: T) => AnyAction;
  onFailure: (error: E) => AnyAction;
  onRequest?: () => AnyAction;
}

export const isAsyncDataThunk = (action: any): action is AsyncDataThunk => {
  return action && action.type === 'ASYNC_DATA_THUNK';
};

export const createAsyncDataThunk = <T, E = Error>(
  payload: () => Promise<T>,
  onSuccess: (data: T) => AnyAction,
  onFailure: (error: E) => AnyAction,
  onRequest?: () => AnyAction
): AsyncDataThunk<T, E> => ({
  type: 'ASYNC_DATA_THUNK',
  payload,
  onSuccess,
  onFailure,
  onRequest,
});

// Middleware for handling async data thunks
export const asyncDataMiddleware: Middleware = 
  (api: MiddlewareAPI) => (next: Dispatch) => (action: AnyAction) => {
    if (isAsyncDataThunk(action)) {
      if (action.onRequest) {
        api.dispatch(action.onRequest());
      }

      action
        .payload()
        .then((data) => {
          api.dispatch(action.onSuccess(data));
        })
        .catch((error: Error) => {
          api.dispatch(action.onFailure(error as any));
        });

      return;
    }

    return next(action);
  };
