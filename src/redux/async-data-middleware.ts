import { Dispatch, MiddlewareAPI, Action } from 'redux';
import { AsyncDataAction, AsyncDataActionType } from './async-data-reducer';

export interface AsyncThunk<T, E = Error> {
  type: string;
  payload?: any;
}

export interface AsyncThunkAction<T, E = Error> extends Action {
  type: string;
  meta?: {
    asyncThunk?: true;
  };
  payload?: {
    promise: Promise<T>;
  };
}

export const createAsyncDataMiddleware = () => (
  store: MiddlewareAPI
) => (next: Dispatch) => (action: any) => {
  if (
    action.payload &&
    action.payload.promise &&
    action.meta &&
    action.meta.asyncThunk === true
  ) {
    // Dispatch loading action
    next({
      type: AsyncDataActionType.REQUEST,
    });

    // Handle the promise
    return action.payload.promise
      .then((data: any) => {
        next({
          type: AsyncDataActionType.SUCCESS,
          payload: data,
        });
        return data;
      })
      .catch((error: Error) => {
        next({
          type: AsyncDataActionType.FAILURE,
          payload: error,
        });
        throw error;
      });
  }

  return next(action);
};
