import { Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncDataThunkConfig<T, E = string> {
  request: () => Promise<T>;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncDataThunk = <T, E = string>(
  config: AsyncDataThunkConfig<T, E>
) => async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
  try {
    dispatch({ type: 'FETCH_REQUEST' });
    const result = await config.request();
    dispatch({ type: 'FETCH_SUCCESS', payload: result });
    config.onSuccess?.(result);
  } catch (error) {
    const errorPayload = error instanceof Error ? (error.message as E) : (error as E);
    dispatch({ type: 'FETCH_FAILURE', payload: errorPayload });
    config.onFailure?.(errorPayload);
  }
};
