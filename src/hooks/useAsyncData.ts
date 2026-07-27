import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/store';
import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
} from '../redux/async-data-adt';

export interface UseAsyncDataResult<T, E = Error> {
  data: AsyncData<T, E>;
  isNotAsked: boolean;
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  error: E | null;
  value: T | null;
}

export const useAsyncData = <T, E = Error>(
  selector: (state: any) => AsyncData<T, E>
): UseAsyncDataResult<T, E> => {
  const data = useAppSelector(selector);

  return {
    data,
    isNotAsked: isNotAsked(data),
    isLoading: isLoading(data),
    isSuccess: isSuccess(data),
    isFailure: isFailure(data),
    error: isFailure(data) ? data.error : null,
    value: isSuccess(data) ? data.data : null,
  };
};
