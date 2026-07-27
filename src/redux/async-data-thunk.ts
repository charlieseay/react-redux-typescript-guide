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
  actions: {
    fetchStart: () => AsyncDataAction<E, A>;
    fetchSuccess: (payload: A) => AsyncDataAction<E, A>;
    fetchFailure: (payload: E) => AsyncDataAction<E, A>;
  }
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch(actions.fetchStart());
    const result = await asyncFn();
    dispatch(actions.fetchSuccess(result));
  } catch (error) {
    dispatch(actions.fetchFailure(error as E));
  }
};
