import { Middleware, AnyAction } from 'redux';
import { AsyncData } from '../redux/async-data-adt';

export interface AsyncAction<T, E = string> extends AnyAction {
  type: string;
  payload?: {
    request: () => Promise<T>;
    onSuccess?: (data: T) => void;
    onFailure?: (error: E) => void;
  };
}

export const createAsyncDataMiddleware = <T, E = string>(
  requestActionType: string,
  successActionType: string,
  failureActionType: string
): Middleware => (store) => (next) => async (action: AsyncAction<T, E>) => {
  if (action.type !== requestActionType) {
    return next(action);
  }

  const { payload } = action;

  if (!payload || typeof payload.request !== 'function') {
    console.error('Invalid async action payload');
    return next(action);
  }

  try {
    next({ type: 'ASYNC_DATA_REQUEST' });
    const data = await payload.request();
    next({ type: successActionType, payload: data });
    payload.onSuccess?.(data);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    next({ type: failureActionType, payload: errorMessage });
    payload.onFailure?.(errorMessage as E);
  }
};
