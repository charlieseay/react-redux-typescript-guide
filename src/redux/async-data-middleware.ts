import { Middleware, Dispatch, AnyAction } from 'redux';
import { RemoteData } from './async-data-adt';

export interface AsyncDataThunkAction<E, A, R = void> {
  type: 'ASYNC_DATA_THUNK';
  payload: {
    request: () => Promise<A>;
    onSuccess?: (data: A) => void;
    onFailure?: (error: E) => void;
  };
}

export const createAsyncDataThunk = <E, A>(
  request: () => Promise<A>,
  onSuccess?: (data: A) => void,
  onFailure?: (error: E) => void
): AsyncDataThunkAction<E, A> => ({
  type: 'ASYNC_DATA_THUNK',
  payload: {
    request,
    onSuccess,
    onFailure,
  },
});

export const createAsyncDataMiddleware = <E>(
  errorTransformer?: (error: unknown) => E
): Middleware => (store) => (next) => async (action: AnyAction) => {
  if (action.type === 'ASYNC_DATA_THUNK') {
    const { request, onSuccess, onFailure } = action.payload;

    // Dispatch request action
    next({ type: 'ASYNC_DATA_REQUEST' });

    try {
      const data = await request();
      next({ type: 'ASYNC_DATA_SUCCESS', payload: data });
      onSuccess?.(data);
    } catch (error) {
      const transformedError = errorTransformer
        ? errorTransformer(error)
        : (error as E);
      next({ type: 'ASYNC_DATA_FAILURE', payload: transformedError });
      onFailure?.(transformedError);
    }
  } else {
    return next(action);
  }
};
