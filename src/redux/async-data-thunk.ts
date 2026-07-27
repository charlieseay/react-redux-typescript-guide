import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction, asyncDataRequest, asyncDataSuccess, asyncDataFailure } from './async-data-reducer';

export type AsyncThunk<T, E = Error> = (
  dispatch: Dispatch<AnyAction>
) => Promise<void>;

export const createAsyncThunk = <T, E = Error>(
  asyncFn: () => Promise<T>,
  onError?: (error: unknown) => E
): AsyncThunk<T, E> => {
  return async (dispatch: Dispatch<AnyAction>) => {
    try {
      dispatch(asyncDataRequest<T, E>());
      const result = await asyncFn();
      dispatch(asyncDataSuccess<T, E>(result));
    } catch (error) {
      const errorPayload = onError ? onError(error) : (error as E);
      dispatch(asyncDataFailure<T, E>(errorPayload));
    }
  };
};
