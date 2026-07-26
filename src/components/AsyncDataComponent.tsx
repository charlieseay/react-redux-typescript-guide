import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = Error> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = Error>({
  data,
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  return (
    <>
      {fold(
        () => onNotAsked?.() ?? null,
        () => onLoading?.() ?? <div>Loading...</div>,
        (value) => onSuccess(value),
        (error) => onFailure?.(error) ?? <div>Error: {String(error)}</div>,
        data
      )}
    </>
  );
};

export interface AsyncDataContainerProps<T, E = Error> {
  data: AsyncData<T, E>;
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  errorComponent?: (error: E) => React.ReactNode;
}

export const AsyncDataContainer = <T, E = Error>({
  data,
  children,
  loadingComponent,
  errorComponent,
}: AsyncDataContainerProps<T, E>): React.ReactElement => {
  if (isLoading(data)) {
    return <>{loadingComponent ?? <div>Loading...</div>}</>;
  }

  if (isFailure(data)) {
    return <>{errorComponent?.(data.error) ?? <div>Error occurred</div>}</>;
  }

  if (isSuccess(data)) {
    return <>{children}</>;
  }

  return <>{children}</>;
};
