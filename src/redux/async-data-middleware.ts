import { Middleware, Dispatch, AnyAction } from 'redux';
import { AsyncDataActionType } from './async-data-reducer';

export interface AsyncThunkAction<T, E = Error> {
  type: string;
  payload: {
    request: () => Promise<T>;
  };
}

export const createAsyncDataMiddleware = <T, E = Error>(): Middleware => 
  (store) => (next) => async (action: AnyAction) => {
    if (!action.payload || typeof action.payload.request !== 'function') {
      return next(action);
    }

    next({
      type: AsyncDataActionType.REQUEST,
    });

    try {
      const result = await action.payload.request();
      next({
        type: AsyncDataActionType.SUCCESS,
        payload: result,
      });
      return result;
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      next({
        type: AsyncDataActionType.FAILURE,
        payload: err,
      });
      throw err;
    }
  };
