import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch } from 'redux';
import { AsyncDataState } from '../redux/async-data-reducer';
import { createAsyncThunk, AsyncThunkConfig } from '../redux/async-data-thunk';
import {
  selectAsyncData,
  selectIsLoading,
  selectIsSuccess,
  selectIsFailure,
  selectData,
  selectError,
} from '../redux/async-data-selectors';
import { AsyncData } from '../redux/async-data-adt';

export interface UseAsyncDataReturn<T, E = Error> {
  data: AsyncData<T, E>;
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  value: T | null;
  error: E | null;
  refetch: () => Promise<T>;
}

export const useAsyncData = <T, E = Error>(
  asyncFn: () => Promise<T>,
  selector: (state: any) => AsyncDataState<T, E>,
  config?: AsyncThunkConfig<T, E>
): UseAsyncDataReturn<T, E> => {
  const dispatch = useDispatch<Dispatch>();
  const state = useSelector(selector);

  const data = selectAsyncData(state);
  const isLoading = selectIsLoading(state);
  const isSuccess = selectIsSuccess(state);
  const isFailure = selectIsFailure(state);
  const value = selectData(state);
  const error = selectError(state);

  const refetch = useCallback(
    () => dispatch(createAsyncThunk(asyncFn, config) as any),
    [dispatch, asyncFn, config]
  );

  return {
    data,
    isLoading,
    isSuccess,
    isFailure,
    value,
    error,
    refetch,
  };
};
