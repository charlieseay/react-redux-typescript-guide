import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { RemoteData } from './async-data-adt';
import { AsyncDataAction, AsyncDataActionType } from './async-data-reducer';

export type AsyncDataThunk<E, A, R = void> = ThunkAction<
  Promise<void>,
  { asyncData: { data: RemoteData<E, A> } },
  undefined,
  AsyncDataAction<E, A>
>;

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  onError?: (error: unknown) => E
): AsyncDataThunk<E, A> => async (dispatch) => {
  dispatch({ type: AsyncDataActionType.FETCH_REQUEST });
  try {
    const result = await asyncFn();
    dispatch({
      type: AsyncDataActionType.FETCH_SUCCESS,
      payload: result,
    });
  } catch (error) {
    const errorPayload = onError ? onError(error) : (error as E);
    dispatch({
      type: AsyncDataActionType.FETCH_FAILURE,
      payload: errorPayload,
    });
  }
};
