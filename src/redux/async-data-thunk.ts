import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { AsyncData } from './async-data-adt';

export interface AsyncDataThunkConfig<T, E = string> {
  request: () => Promise<T>;
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncDataThunk = <T, E = string>(
  actionType: string,
  config: AsyncDataThunkConfig<T, E>
): ThunkAction<Promise<AsyncData<T, E>>, any, any, AnyAction> => {
  return async (dispatch: ThunkDispatch<any, any, AnyAction>) => {
    try {
      dispatch({ type: `${actionType}_REQUEST` });
      const data = await config.request();
      dispatch({ type: `${actionType}_SUCCESS`, payload: data });
      config.onSuccess?.(data);
      return { type: 'Success', payload: data } as AsyncData<T, E>;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      dispatch({ type: `${actionType}_FAILURE`, error: errorMessage });
      config.onFailure?.(errorMessage as E);
      return { type: 'Failure', error: errorMessage as E } as AsyncData<T, E>;
    }
  };
};
