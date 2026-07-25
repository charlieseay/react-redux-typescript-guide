import React from 'react';
import { RemoteData, fold, isLoading, isFailure, isSuccess } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<E, A> {
  data: RemoteData<E, A>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: A) => React.ReactNode;
}

export const AsyncDataComponent = <E, A>({
  data,
  onNotAsked = () => null,
  onLoading = () => <div>Loading...</div>,
  onFailure = (error) => <div>Error: {String(error)}</div>,
  onSuccess,
}: AsyncDataComponentProps<E, A>): JSX.Element => {
  return (
    <>
      {fold(
        onNotAsked,
        onLoading,
        onFailure,
        onSuccess
      )(data) as JSX.Element}
    </>
  );
};

export interface ConditionalAsyncDataProps<E, A> {
  data: RemoteData<E, A>;
  children: (data: A) => React.ReactNode;
  fallback?: React.ReactNode;
  error?: (error: E) => React.ReactNode;
  loading?: React.ReactNode;
}

export const ConditionalAsyncData = <E, A>({
  data,
  children,
  fallback = null,
  error: errorComponent = (e) => <div>Error: {String(e)}</div>,
  loading: loadingComponent = <div>Loading...</div>,
}: ConditionalAsyncDataProps<E, A>): JSX.Element | null => {
  if (isSuccess(data)) {
    return <>{children(data.data)}</>;
  }

  if (isLoading(data)) {
    return <>{loadingComponent}</>;
  }

  if (isFailure(data)) {
    return <>{errorComponent(data.error)}</>;
  }

  return <>{fallback}</>;
};
