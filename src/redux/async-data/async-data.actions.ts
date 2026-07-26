import { Action } from 'redux';
import { AsyncData, AsyncDataUtils } from './async-data.types';

/**
 * Action creators for async data operations
 */
export const createAsyncAction = <T, E = Error>(
  actionType: string
) => {
  const REQUEST = `${actionType}_REQUEST`;
  const SUCCESS = `${actionType}_SUCCESS`;
  const FAILURE = `${actionType}_FAILURE`;

  return {
    REQUEST,
    SUCCESS,
    FAILURE,
    request: (): Action => ({
      type: REQUEST,
    }),
    success: (payload: T): Action & { payload: T } => ({
      type: SUCCESS,
      payload,
    }),
    failure: (error: E): Action & { error: E } => ({
      type: FAILURE,
      error,
    }),
  };
};

/**
 * Thunk action creator for handling async operations
 */
export const createAsyncThunk = <T, E = Error>(
  actionType: string,
  asyncFn: () => Promise<T>
) => {
  const actions = createAsyncAction<T, E>(actionType);

  return () => async (dispatch: any) => {
    try {
      dispatch(actions.request());
      const result = await asyncFn();
      dispatch(actions.success(result));
      return result;
    } catch (error) {
      const asyncError = error instanceof Error ? (error as E) : (new Error(String(error)) as E);
      dispatch(actions.failure(asyncError));
      throw asyncError;
    }
  };
};
