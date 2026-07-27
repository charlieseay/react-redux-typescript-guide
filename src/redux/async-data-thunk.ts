import { ThunkAction } from 'redux-thunk';
import { Action, Dispatch } from 'redux';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
  AsyncDataAction,
} from './async-data-reducer';

export type AsyncThunk<T, E = string, S = any> = ThunkAction<
  Promise<void>,
  S,
  undefined,
  AsyncDataAction<T, E>
>;

// Thunk creator factory
export const createAsyncThunk = <T, E = string>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E> => async (dispatch: Dispatch) => {
  try {
    dispatch(asyncDataRequest());
    const data = await asyncFn();
    dispatch(asyncDataSuccess(data));
  } catch (error) {
    const errorPayload = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as unknown as E;
    dispatch(asyncDataFailure(errorPayload));
  }
};

// Typed thunk creator for better type safety
export const createTypedAsyncThunk = <T, E = string, S = any>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E, S> => async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
  try {
    dispatch(asyncDataRequest());
    const data = await asyncFn();
    dispatch(asyncDataSuccess(data));
  } catch (error) {
    const errorPayload = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as unknown as E;
    dispatch(asyncDataFailure(errorPayload));
  }
};
