import React from 'react';
import { AsyncData, fold, isLoading, isFailure, isSuccess } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = string> {
  asyncData: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
  asyncData,
  onNotAsked = () => null,
  onLoading = () => <div>Loading...</div>,
  onSuccess,
  onFailure = (error) => <div>Error: {String(error)}</div>,
}: AsyncDataComponentProps<T, E>): JSX.Element => {
  return (
    <>
      {fold(
        onNotAsked,
        onLoading,
        onSuccess,
        onFailure
      )(asyncData)}
    </>
  );
};

export const useAsyncData = <T, E = string>(
  asyncData: AsyncData<T, E>
) => ({
  isLoading: isLoading(asyncData),
  isFailure: isFailure(asyncData),
  isSuccess: isSuccess(asyncData),
  data: isSuccess(asyncData) ? asyncData.data : null,
  error: isFailure(asyncData) ? asyncData.error : null,
});
