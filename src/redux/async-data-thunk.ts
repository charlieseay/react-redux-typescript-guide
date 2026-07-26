import { ThunkAction } from 'redux-thunk';
import { AsyncData } from './async-data-adt';
import { createAsyncDataActions } from './async-data-reducer';

export type AppThunk<R = void> = ThunkAction<
  R,
  any,
  undefined,
  any
>;

export const createAsyncDataThunk = <T, E = Error>(
  prefix: string,
  asyncFn: () => Promise<T>
): AppThunk => async (dispatch) => {
  const actions = createAsyncDataActions<T, E>(prefix);

  try {
    dispatch(actions.request());
    const data = await asyncFn();
    dispatch(actions.success(data));
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    dispatch(actions.failure(errorObj as E));
  }
};

export const createAsyncDataThunkWithPayload = <P, T, E = Error>(
  prefix: string,
  asyncFn: (payload: P) => Promise<T>
): ((payload: P) => AppThunk) => (payload: P) => async (dispatch) => {
  const actions = createAsyncDataActions<T, E>(prefix);

  try {
    dispatch(actions.request());
    const data = await asyncFn(payload);
    dispatch(actions.success(data));
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    dispatch(actions.failure(errorObj as E));
  }
};
