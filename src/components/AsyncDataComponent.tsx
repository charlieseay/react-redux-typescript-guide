import React from 'react';
import { AsyncData, foldAsyncData } from '../redux/async-data-adt';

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
      {foldAsyncData(
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (value) => <>{onSuccess(value)}</>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
        data
      )}
    </>
  );
};

// Hook for using async data in components
export const useAsyncData = <T, E = string>(data: AsyncData<T, E>) => {
  return {
    data: data.type === 'Success' ? data.data : null,
    error: data.type === 'Failure' ? data.error : null,
    isLoading: data.type === 'Loading',
    isNotAsked: data.type === 'NotAsked',
    hasError: data.type === 'Failure',
    isSuccess: data.type === 'Success',
  };
};
