import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncThunk<T, E = string> = (
  dispatch: Dispatch<AsyncDataAction<T, E>>
) => Promise<void>;

export const createAsyncThunk = <T, E = string>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E> => async (dispatch) => {
  try {
    dispatch({ type: 'ASYNC_DATA_REQUEST' });
    const result = await asyncFn();
    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
  } catch (error) {
    const errorPayload = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as E;
    dispatch({ type: 'ASYNC_DATA_FAILURE', payload: errorPayload });
  }
};
