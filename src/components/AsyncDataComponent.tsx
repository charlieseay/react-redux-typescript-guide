import React from 'react';
import { AsyncData, foldAsyncData, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T> {
  data: AsyncData<T, string>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (payload: T) => React.ReactNode;
  onFailure?: (error: string) => React.ReactNode;
}

/**
 * Component for rendering async data with proper state handling
 */
export const AsyncDataComponent = <T,>({
  data,
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: AsyncDataComponentProps<T>): React.ReactElement => {
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: string) => <div>Error: {error}</div>;

  return (
    <>
      {foldAsyncData(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onSuccess,
        onFailure || defaultFailure
      )(data)}
    </>
  );
};

/**
 * Hook for using async data in components
 */
export const useAsyncData = <T,>(data: AsyncData<T, string>) => {
  return {
    isLoading: isLoading(data),
    isSuccess: isSuccess(data),
    isFailure: isFailure(data),
    value: isSuccess(data) ? data.payload : null,
    error: isFailure(data) ? data.error : null,
  };
};
