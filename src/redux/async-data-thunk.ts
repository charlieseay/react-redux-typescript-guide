import { ThunkAction } from 'redux-thunk';
import { RootState } from './store';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncThunk<E, A> = ThunkAction<
  Promise<void>,
  RootState,
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncThunk = <E, A>(
  fetchFn: () => Promise<A>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<E, A> => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_START' });
    const data = await fetchFn();
    dispatch({ type: 'FETCH_SUCCESS', payload: data });
  } catch (error) {
    const errorPayload = errorHandler ? errorHandler(error) : (error as E);
    dispatch({ type: 'FETCH_FAILURE', payload: errorPayload });
  }
};
