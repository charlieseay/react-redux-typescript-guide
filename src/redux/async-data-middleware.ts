import { Middleware, MiddlewareAPI, Dispatch, AnyAction } from 'redux';
import {
  requestAsyncData,
  successAsyncData,
  failureAsyncData,
} from './async-data-reducer';

export interface AsyncDataThunkAction<T, E = string> {
  type: 'ASYNC_DATA_THUNK';
  payload: {
    request: () => Promise<T>;
    onSuccess?: (data: T) => void;
    onFailure?: (error: E) => void;
  };
}

export const createAsyncDataThunk = <T, E = string>(
  request: () => Promise<T>,
  onSuccess?: (data: T) => void,
  onFailure?: (error: E) => void,
): AsyncDataThunkAction<T, E> => ({
  type: 'ASYNC_DATA_THUNK',
  payload: {
    request,
    onSuccess,
    onFailure,
  },
});

export const asyncDataMiddleware: Middleware = (api: MiddlewareAPI) => (
  next: Dispatch<AnyAction>,
) => (action: AnyAction) => {
  if (action.type === 'ASYNC_DATA_THUNK') {
    const { request, onSuccess, onFailure } = action.payload;

    api.dispatch(requestAsyncData());

    return request()
      .then((data) => {
        api.dispatch(successAsyncData(data));
        if (onSuccess) {
          onSuccess(data);
        }
        return data;
      })
      .catch((error) => {
        const errorMessage = error instanceof Error ? error.message : String(error);
        api.dispatch(failureAsyncData(errorMessage));
        if (onFailure) {
          onFailure(errorMessage as any);
        }
        throw error;
      });
  }

  return next(action);
};
