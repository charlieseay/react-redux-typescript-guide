import { Dispatch } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export const requestAsyncData = <T, E = string>(): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_REQUEST',
});

export const successAsyncData = <T, E = string>(payload: T): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_SUCCESS',
  payload,
});

export const failureAsyncData = <T, E = string>(payload: E): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_FAILURE',
  payload,
});

export const fetchAsyncData = <T, E = string>(
  fetchFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
  try {
    dispatch(requestAsyncData<T, E>());
    const data = await fetchFn();
    dispatch(successAsyncData<T, E>(data));
  } catch (error) {
    const errorMessage = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as E;
    dispatch(failureAsyncData<T, E>(errorMessage));
  }
};
