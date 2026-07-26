import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData, fold } from './async-data-adt';
import { createAsyncDataThunk } from './async-data-middleware';

export const useAsyncData = <T, E = string>(
  selector: (state: any) => AsyncData<T, E>,
) => {
  const data = useSelector(selector);

  return {
    data,
    isNotAsked: data.type === 'NotAsked',
    isLoading: data.type === 'Loading',
    isSuccess: data.type === 'Success',
    isFailure: data.type === 'Failure',
    value: data.type === 'Success' ? data.data : null,
    error: data.type === 'Failure' ? data.error : null,
  };
};

export const useAsyncDataThunk = <T, E = string>() => {
  const dispatch = useDispatch();

  return useCallback(
    (
      request: () => Promise<T>,
      onSuccess?: (data: T) => void,
      onFailure?: (error: E) => void,
    ) => {
      return dispatch(createAsyncDataThunk(request, onSuccess, onFailure) as any);
    },
    [dispatch],
  );
};

export const useAsyncDataFold = <T, E = string, R = any>(
  selector: (state: any) => AsyncData<T, E>,
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R,
): R => {
  const data = useSelector(selector);
  return fold(onNotAsked, onLoading, onSuccess, onFailure)(data);
};
