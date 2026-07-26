import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncThunkConfig<T, E = Error> {
  onRequest: () => Promise<T>;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncDataThunk = <T, E = Error>(
  config: AsyncThunkConfig<T, E>
) => {
  return async (dispatch: Dispatch<AsyncDataAction<T, E>>): Promise<void> => {
    try {
      dispatch({ type: 'ASYNC_DATA_REQUEST' });
      const result = await config.onRequest();
      dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
      config.onSuccess?.(result);
    } catch (error) {
      const asyncError = error instanceof Error ? (error as E) : (new Error(String(error)) as E);
      dispatch({ type: 'ASYNC_DATA_FAILURE', payload: asyncError });
      config.onFailure?.(asyncError);
    }
  };
};
