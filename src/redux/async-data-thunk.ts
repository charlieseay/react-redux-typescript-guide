import { ThunkAction } from 'redux-thunk';
import { AnyAction } from 'redux';
import { createAsyncDataActions } from './async-data-reducer';

export type AsyncThunk<T, E = Error, S = any> = ThunkAction<
  Promise<void>,
  S,
  undefined,
  AnyAction
>;

export const createAsyncThunk = <T, E = Error, S = any>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => {
  const actions = createAsyncDataActions<T, E>();

  return (): AsyncThunk<T, E, S> => async (dispatch) => {
    try {
      dispatch(actions.request());
      const result = await asyncFn();
      dispatch(actions.success(result));
    } catch (error) {
      const processedError = errorHandler
        ? errorHandler(error)
        : (error as E);
      dispatch(actions.failure(processedError));
    }
  };
};
