import { ThunkAction } from 'redux-thunk';
import { AsyncDataAction } from './async-data-reducer';
import { RootState } from './store';

export type AsyncDataThunk<T, E = string> = ThunkAction<
  Promise<void>,
  RootState,
  undefined,
  AsyncDataAction<T, E>
>;

export const createAsyncDataThunk = <T, E = string>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncDataThunk<T, E> => async (dispatch) => {
  dispatch({ type: 'ASYNC_DATA_REQUEST' });

  try {
    const payload = await asyncFn();
    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload });
  } catch (error) {
    const errorMessage =
      errorHandler?.(error) ||
      (error instanceof Error ? (error.message as E) : ('Unknown error' as E));
    dispatch({ type: 'ASYNC_DATA_FAILURE', error: errorMessage });
  }
};
