import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction, AsyncDataActionType } from './async-data-reducer';

export interface AsyncThunkConfig<T, E = string> {
  onRequest?: () => void;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncThunk = <T, E = string>(
  asyncFn: () => Promise<T>,
  config: AsyncThunkConfig<T, E> = {}
) => async (dispatch: Dispatch<AnyAction>): Promise<void> => {
  try {
    config.onRequest?.();
    dispatch({
      type: AsyncDataActionType.REQUEST,
    } as AsyncDataAction<T, E>);

    const result = await asyncFn();
    config.onSuccess?.(result);
    dispatch({
      type: AsyncDataActionType.SUCCESS,
      payload: result,
    } as AsyncDataAction<T, E>);
  } catch (error) {
    const errorPayload = error instanceof Error ? error.message : String(error);
    config.onFailure?.(errorPayload as E);
    dispatch({
      type: AsyncDataActionType.FAILURE,
      payload: errorPayload,
    } as AsyncDataAction<T, E>);
  }
};
