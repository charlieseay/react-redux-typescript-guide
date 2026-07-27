import { ThunkAction } from 'redux-thunk';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncDataThunk<E, A, S> = ThunkAction<
  Promise<void>,
  S,
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A, S>(
  asyncFn: () => Promise<A>,
  onError?: (error: unknown) => E
): AsyncDataThunk<E, A, S> => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_START' });
    const result = await asyncFn();
    dispatch({ type: 'FETCH_SUCCESS', payload: result });
  } catch (error) {
    const errorPayload = onError
      ? onError(error)
      : (error as E);
    dispatch({ type: 'FETCH_FAILURE', payload: errorPayload });
  }
};
