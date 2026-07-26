import { Dispatch } from 'redux';
import { AsyncData, AsyncDataAction } from './async-data-adt';
import { asyncDataActions } from './async-data-reducer';

export interface AsyncDataThunkConfig<T, E = string> {
  request: () => Promise<T>;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncDataThunk = <T, E = string>(
  config: AsyncDataThunkConfig<T, E>
) => {
  return async (dispatch: Dispatch<AsyncDataAction<T, E>>) => {
    try {
      dispatch(asyncDataActions.fetchStart<T, E>());
      const data = await config.request();
      dispatch(asyncDataActions.fetchSuccess<T, E>(data));
      config.onSuccess?.(data);
    } catch (error) {
      const errorPayload = (error instanceof Error ? error.message : String(error)) as E;
      dispatch(asyncDataActions.fetchFailure<T, E>(errorPayload));
      config.onFailure?.(errorPayload);
    }
  };
};
