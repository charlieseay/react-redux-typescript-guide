import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncThunk<T, E = Error> = (
  dispatch: Dispatch<AnyAction>
) => Promise<void>;

export const createAsyncThunk = <T, E = Error>(
  asyncFn: () => Promise<T>,
  onSuccess?: (data: T) => void,
  onError?: (error: E) => void
): AsyncThunk<T, E> => async (dispatch: Dispatch<AnyAction>) => {
  try {
    dispatch({ type: 'ASYNC_DATA_REQUEST' });
    const result = await asyncFn();
    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
    if (onSuccess) {
      onSuccess(result);
    }
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    dispatch({ type: 'ASYNC_DATA_FAILURE', payload: err as E });
    if (onError) {
      onError(err as E);
    }
  }
};
