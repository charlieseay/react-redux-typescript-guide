import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData } from '../redux/async-data-adt';
import { AsyncDataAction } from '../redux/async-data-reducer';

export interface UseAsyncDataOptions<T, E = string> {
  onSuccess?: (data: T) => void;
  onFailure?: (error: E) => void;
}

export const useAsyncData = <T, E = string>(
  selector: (state: any) => AsyncData<T, E>,
  options?: UseAsyncDataOptions<T, E>
) => {
  const dispatch = useDispatch();
  const data = useSelector(selector);

  const request = useCallback(() => {
    dispatch({ type: 'ASYNC_DATA_REQUEST' } as AsyncDataAction<T, E>);
  }, [dispatch]);

  const success = useCallback(
    (payload: T) => {
      dispatch({ type: 'ASYNC_DATA_SUCCESS', payload } as AsyncDataAction<T, E>);
      options?.onSuccess?.(payload);
    },
    [dispatch, options]
  );

  const failure = useCallback(
    (payload: E) => {
      dispatch({ type: 'ASYNC_DATA_FAILURE', payload } as AsyncDataAction<T, E>);
      options?.onFailure?.(payload);
    },
    [dispatch, options]
  );

  const reset = useCallback(() => {
    dispatch({ type: 'ASYNC_DATA_RESET' } as AsyncDataAction<T, E>);
  }, [dispatch]);

  return { data, request, success, failure, reset };
};
