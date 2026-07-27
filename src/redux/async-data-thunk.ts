import { ThunkAction } from 'redux-thunk';
import { AnyAction } from 'redux';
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

export const createAsyncThunk = <T, E = string, S = any>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E, S> => async (dispatch) => {
  try {
    dispatch(asyncDataRequest<T, E>());
    const result = await asyncFn();
    dispatch(asyncDataSuccess<T, E>(result));
  } catch (error) {
    const errorMessage = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as E;
    dispatch(asyncDataFailure<T, E>(errorMessage));
  }
};
