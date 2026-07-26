import { Middleware, MiddlewareAPI, Dispatch, AnyAction } from 'redux';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
} from './async-data.actions';

/**
 * Async data middleware for handling async operations
 * Automatically dispatches request, success, and failure actions
 */

export interface AsyncThunk<T> {
  type: 'ASYNC_THUNK';
  requestId: string;
  promise: Promise<T>;
}

export const isAsyncThunk = (action: any): action is AsyncThunk<any> => {
  return action && action.type === 'ASYNC_THUNK';
};

export const createAsyncThunk = <T,>(
  requestId: string,
  promise: Promise<T>
): AsyncThunk<T> => ({
  type: 'ASYNC_THUNK',
  requestId,
  promise,
});

export const asyncDataMiddleware: Middleware = (store: MiddlewareAPI) => (
  next: Dispatch
) => (action: AnyAction) => {
  if (isAsyncThunk(action)) {
    const { requestId, promise } = action;

    // Dispatch request action
    store.dispatch(asyncDataRequest(requestId));

    // Handle promise
    promise
      .then((data) => {
        store.dispatch(asyncDataSuccess(requestId, data));
      })
      .catch((error) => {
        const errorMessage = error instanceof Error ? error.message : String(error);
        store.dispatch(asyncDataFailure(requestId, errorMessage));
      });

    return;
  }

  return next(action);
};
