import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncThunkConfig {
  rejectValue?: unknown;
}

export const createAsyncThunk = <T, E = Error>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
  try {
    dispatch({ type: 'ASYNC_DATA_REQUEST' });
    const result = await asyncFn();
    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
    return result;
  } catch (error) {
    const processedError = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error : new Error(String(error))) as E;
    dispatch({ type: 'ASYNC_DATA_FAILURE', payload: processedError });
    throw processedError;
  }
};

export const createAsyncThunkWithReset = <T, E = Error>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => ({
  request: createAsyncThunk(asyncFn, errorHandler),
  reset: (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
    dispatch({ type: 'ASYNC_DATA_RESET' });
  },
});
