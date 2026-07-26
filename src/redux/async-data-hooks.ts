import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { AsyncData, isLoading, isSuccess, isFailure } from './async-data-adt';

export const useAsyncData = <T, E>(
  selector: (state: any) => AsyncData<T, E>
) => {
  const data = useSelector(selector);
  const dispatch = useDispatch();

  return {
    data,
    isLoading: isLoading(data),
    isSuccess: isSuccess(data),
    isFailure: isFailure(data),
    value: isSuccess(data) ? data.data : null,
    error: isFailure(data) ? data.error : null,
    dispatch,
  };
};

export const useAsyncDataCallback = <T, E>(
  asyncFn: () => Promise<T>,
  onSuccess?: (data: T) => void,
  onFailure?: (error: E) => void
) => {
  const dispatch = useDispatch();

  return useCallback(async () => {
    try {
      const result = await asyncFn();
      if (onSuccess) {
        onSuccess(result);
      }
      return result;
    } catch (error) {
      const errorPayload = error instanceof Error ? error.message : error;
      if (onFailure) {
        onFailure(errorPayload as E);
      }
      throw error;
    }
  }, [dispatch, onSuccess, onFailure]);
};
