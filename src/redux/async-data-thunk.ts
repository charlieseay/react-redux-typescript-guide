import { ThunkAction } from 'redux-thunk';
import { RootState } from './store';
import { AsyncDataAction } from './async-data-reducer';

export type AsyncDataThunk<E, A> = ThunkAction<
  Promise<void>,
  RootState,
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  onError?: (error: unknown) => E
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_START' } as AsyncDataAction<E, A>);
    const result = await asyncFn();
    dispatch({
      type: 'FETCH_SUCCESS',
      payload: result,
    } as AsyncDataAction<E, A>);
  } catch (error) {
    const errorPayload = onError ? onError(error) : (error as E);
    dispatch({
      type: 'FETCH_FAILURE',
      payload: errorPayload,
    } as AsyncDataAction<E, A>);
  }
};
