import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { Action, AnyAction } from 'redux';
import { AsyncData } from './async-data-adt';

export type AsyncThunk<T, E = string, S = any> = ThunkAction<
  Promise<void>,
  S,
  undefined,
  AnyAction
>;

export const createAsyncThunk = <T, E = string, S = any>(
  requestAction: () => Action,
  successAction: (data: T) => Action,
  failureAction: (error: E) => Action,
  asyncFn: () => Promise<T>
): AsyncThunk<T, E, S> => async (dispatch) => {
  try {
    dispatch(requestAction());
    const data = await asyncFn();
    dispatch(successAction(data));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    dispatch(failureAction(errorMessage as E));
  }
};

export const createAsyncActions = <T, E = string>(prefix: string) => ({
  request: () => ({ type: `${prefix}_REQUEST` }),
  success: (data: T) => ({ type: `${prefix}_SUCCESS`, payload: data }),
  failure: (error: E) => ({ type: `${prefix}_FAILURE`, payload: error }),
  reset: () => ({ type: `${prefix}_RESET` }),
});
