import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure, isNotAsked } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E = string> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
  data,
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  return (
    <>
      {fold(
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (value) => onSuccess(value),
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
        data
      )}
    </>
  );
};

// Alternative hook-based approach
export const useAsyncData = <T, E = string>(data: AsyncData<T, E>) => {
  return {
    isNotAsked: isNotAsked(data),
    isLoading: isLoading(data),
    isSuccess: isSuccess(data),
    isFailure: isFailure(data),
    data: isSuccess(data) ? data.data : null,
    error: isFailure(data) ? data.error : null,
  };
};
