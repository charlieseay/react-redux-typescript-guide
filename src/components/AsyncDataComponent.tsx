import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = string> {
  asyncData: AsyncData<T, E>;
  onSuccess: (data: T) => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onNotAsked?: () => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
  asyncData: ad,
  onSuccess,
  onLoading,
  onFailure,
  onNotAsked,
}: AsyncDataComponentProps<T, E>): JSX.Element => {
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: E) => <div>Error: {String(error)}</div>;
  const defaultNotAsked = () => <div>Not asked</div>;

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onSuccess,
        onFailure || defaultFailure
      )(ad)}
    </>
  );
};

export const useAsyncData = <T, E = string>(ad: AsyncData<T, E>) => ({
  isLoading: isLoading(ad),
  isSuccess: isSuccess(ad),
  isFailure: isFailure(ad),
  data: isSuccess(ad) ? ad.data : null,
  error: isFailure(ad) ? ad.error : null,
});
