import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E extends string = string>({
  data,
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: E) => <div>Error: {error}</div>;

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onSuccess,
        onFailure || defaultFailure
      )(data)}
    </>
  );
};

// Hook for using AsyncData in components
export const useAsyncData = <T, E extends string = string>(data: AsyncData<T, E>) => {
  return {
    isNotAsked: data.type === 'NotAsked',
    isLoading: data.type === 'Loading',
    isSuccess: data.type === 'Success',
    isFailure: data.type === 'Failure',
    data: data.type === 'Success' ? data.data : null,
    error: data.type === 'Failure' ? data.error : null,
  };
};
