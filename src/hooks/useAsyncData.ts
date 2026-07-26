import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData } from '../redux/async-data-adt';
import { AsyncDataState } from '../redux/async-data-reducer';

export interface UseAsyncDataOptions {
  onSuccess?: (data: any) => void;
  onFailure?: (error: Error) => void;
}

export const useAsyncData = <T, E = Error>(
  selector: (state: any) => AsyncDataState<T, E>,
  options?: UseAsyncDataOptions
) => {
  const dispatch = useDispatch();
  const state = useSelector(selector);

  const execute = useCallback(
    async (request: () => Promise<T>) => {
      try {
        dispatch({
          type: 'ASYNC_DATA_REQUEST',
        });
        const result = await request();
        dispatch({
          type: 'ASYNC_DATA_SUCCESS',
          payload: result,
        });
        options?.onSuccess?.(result);
        return result;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        dispatch({
          type: 'ASYNC_DATA_FAILURE',
          payload: err,
        });
        options?.onFailure?.(err);
        throw err;
      }
    },
    [dispatch, options]
  );

  const reset = useCallback(() => {
    dispatch({
      type: 'ASYNC_DATA_RESET',
    });
  }, [dispatch]);

  return {
    data: state.data,
    execute,
    reset,
  };
};
