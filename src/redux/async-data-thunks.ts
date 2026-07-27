import { ThunkAction } from 'redux-thunk';
import { AsyncDataAction, AsyncDataState } from './async-data-reducer';

export type AsyncDataThunk<E, A, R = void> = ThunkAction<
  Promise<void>,
  { asyncData: AsyncDataState<E, A> },
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  errorHandler?: (error: unknown) => E
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_START' });
    const result = await asyncFn();
    dispatch({ type: 'FETCH_SUCCESS', payload: result });
  } catch (error) {
    const handledError = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as unknown as E;
    dispatch({ type: 'FETCH_FAILURE', payload: handledError });
  }
};
