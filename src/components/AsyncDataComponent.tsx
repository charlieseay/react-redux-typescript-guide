import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AsyncDataState } from '../redux/async-data-reducer';
import {
  selectAsyncDataValue,
  selectAsyncDataError,
  selectIsAsyncDataLoading,
  selectAsyncDataFold,
} from '../redux/async-data-selectors';
import { AsyncData, foldAsyncData } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E = string> {
  data: AsyncData<T, E>;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onNotAsked?: () => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
  data,
  onLoading,
  onSuccess,
  onFailure,
  onNotAsked,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  return (
    <>
      {foldAsyncData(
        data,
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (value) => <>{onSuccess(value)}</>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>
      )}
    </>
  );
};

interface UseAsyncDataResult<T, E = string> {
  data: T | null;
  error: E | null;
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  isNotAsked: boolean;
}

export const useAsyncData = <T, E = string>(
  selector: (state: any) => AsyncDataState<T, E>
): UseAsyncDataResult<T, E> => {
  const state = useSelector(selector);

  return {
    data: selectAsyncDataValue(state),
    error: selectAsyncDataError(state),
    isLoading: selectIsAsyncDataLoading(state),
    isSuccess: selectAsyncDataFold(
      state,
      () => false,
      () => false,
      () => true,
      () => false
    ),
    isFailure: selectAsyncDataFold(
      state,
      () => false,
      () => false,
      () => false,
      () => true
    ),
    isNotAsked: selectAsyncDataFold(
      state,
      () => true,
      () => false,
      () => false,
      () => false
    ),
  };
};
