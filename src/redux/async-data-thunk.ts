import { Dispatch } from 'redux';
import { AsyncDataAction, createAsyncDataActions } from './async-data-reducer';

export type AsyncThunk<T, E = string> = (
  dispatch: Dispatch<AsyncDataAction<T, E>>,
  getState: () => any
) => Promise<void>;

export const createAsyncThunk = <T, E = string>(
  prefix: string,
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E> => {
  const actions = createAsyncDataActions<T, E>(prefix);

  return async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
    try {
      dispatch(actions.request());
      const result = await asyncFn();
      dispatch(actions.success(result));
    } catch (error) {
      const errorMessage = errorHandler
        ? errorHandler(error)
        : (error instanceof Error ? error.message : 'Unknown error') as E;
      dispatch(actions.failure(errorMessage));
    }
  };
};
