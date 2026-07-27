import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { RemoteData } from './async-data-adt';
import { AsyncDataAction, AsyncDataState } from './async-data-reducer';

export type AsyncDataThunk<E, A, R = void> = ThunkAction<
  Promise<R>,
  { asyncData: AsyncDataState<E, A> },
  undefined,
  AsyncDataAction<E, A>
>;

export type AsyncDataThunkDispatch<E, A> = ThunkDispatch<
  { asyncData: AsyncDataState<E, A> },
  undefined,
  AnyAction
>;

// Generic thunk creator for async operations
export const createAsyncDataThunk = <E, A>(
  asyncOperation: () => Promise<A>,
  onError: (error: unknown) => E,
  actions: {
    fetchStart: () => AsyncDataAction<E, A>;
    fetchSuccess: (payload: A) => AsyncDataAction<E, A>;
    fetchFailure: (payload: E) => AsyncDataAction<E, A>;
  }
): AsyncDataThunk<E, A> => async (dispatch) => {
  try {
    dispatch(actions.fetchStart());
    const result = await asyncOperation();
    dispatch(actions.fetchSuccess(result));
    return result;
  } catch (error) {
    const errorPayload = onError(error);
    dispatch(actions.fetchFailure(errorPayload));
    throw errorPayload;
  }
};
