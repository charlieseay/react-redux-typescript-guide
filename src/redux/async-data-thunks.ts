import { ThunkAction } from 'redux-thunk';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncDataThunk<E, A, R = void> = ThunkAction<
  Promise<void>,
  any,
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A>(
  fetchFn: () => Promise<A>,
  errorTransform: (error: unknown) => E = (error) => error as E
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_START' });
    const result = await fetchFn();
    dispatch({ type: 'FETCH_SUCCESS', payload: result });
  } catch (error) {
    dispatch({
      type: 'FETCH_FAILURE',
      payload: errorTransform(error),
    });
  }
};
