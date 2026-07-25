import { Middleware, AnyAction, Dispatch } from 'redux';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
} from './async-data-reducer';

export interface AsyncDataThunkAction<E, A, R = void> {
  type: 'ASYNC_DATA_THUNK';
  payload: () => Promise<A>;
  onError?: (error: unknown) => E;
}

export const isAsyncDataThunk = (action: AnyAction): action is AsyncDataThunkAction<any, any> =>
  action.type === 'ASYNC_DATA_THUNK';

export const createAsyncDataMiddleware = <E, A>(): Middleware => {
  return (store) => (next: Dispatch) => (action: AnyAction) => {
    if (!isAsyncDataThunk(action)) {
      return next(action);
    }

    const { payload, onError } = action;

    next(asyncDataRequest<E, A>());

    return payload()
      .then((data: A) => {
        next(asyncDataSuccess<E, A>(data));
        return data;
      })
      .catch((error: unknown) => {
        const mappedError = onError ? onError(error) : (error as E);
        next(asyncDataFailure<E, A>(mappedError));
        throw error;
      });
  };
};

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  onError?: (error: unknown) => E
): AsyncDataThunkAction<E, A> => ({
  type: 'ASYNC_DATA_THUNK',
  payload: asyncFn,
  onError,
});
