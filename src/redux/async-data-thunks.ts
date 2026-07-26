import { ThunkAction } from 'redux-thunk';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncDataThunk<E, A, R = void> = ThunkAction<
  Promise<void>,
  any,
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  errorHandler?: (error: unknown) => E,
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch({ type: 'ASYNC_DATA_REQUEST' });
    const result = await asyncFn();
    dispatch({ type: 'ASYNC_DATA_SUCCESS', payload: result });
  } catch (error) {
    const mappedError = errorHandler
      ? errorHandler(error)
      : ((error instanceof Error ? error.message : 'Unknown error') as unknown as E);
    dispatch({ type: 'ASYNC_DATA_FAILURE', payload: mappedError });
  }
};
