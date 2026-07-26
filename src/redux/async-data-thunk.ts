import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncThunkConfig<T, E = Error> {
  onRequest?: () => void;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncThunk = <T, E = Error>(
  asyncFn: () => Promise<T>,
  config?: AsyncThunkConfig<T, E>
) => async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
  try {
    dispatch({ type: 'ASYNC_DATA_REQUEST' });
    config?.onRequest?.();

    const result = await asyncFn();

    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
    config?.onSuccess?.(result);

    return result;
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    dispatch({ type: 'ASYNC_DATA_FAILURE', payload: err as E });
    config?.onFailure?.(err as E);

    throw err;
  }
};
