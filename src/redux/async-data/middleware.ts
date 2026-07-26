import { Middleware, AnyAction } from 'redux';
import { asyncDataActions } from './actions';

export interface AsyncThunk<T> {
  type: string;
  payload: () => Promise<T>;
}

/**
 * Middleware for handling async operations with RemoteData ADT
 * Automatically dispatches request, success, and failure actions
 */
export const asyncDataMiddleware: Middleware = (store) => (next) => (
  action: AnyAction
) => {
  if (action.type && action.type.endsWith('_ASYNC')) {
    const key = action.payload?.key;
    const asyncFn = action.payload?.fn;

    if (!key || typeof asyncFn !== 'function') {
      console.error('Invalid async action: missing key or fn');
      return next(action);
    }

    // Dispatch loading state
    store.dispatch(asyncDataActions.request(key));

    // Execute async operation
    Promise.resolve()
      .then(() => asyncFn())
      .then((data) => {
        store.dispatch(asyncDataActions.success(key, data));
      })
      .catch((error) => {
        const err = error instanceof Error ? error : new Error(String(error));
        store.dispatch(asyncDataActions.failure(key, err));
      });

    return;
  }

  return next(action);
};
