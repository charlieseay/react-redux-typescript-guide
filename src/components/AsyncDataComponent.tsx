import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure, isNotAsked } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E = Error> {
  asyncData: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = Error>({
  asyncData,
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
        (data) => <>{onSuccess(data)}</>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>
      )(asyncData)}
    </>
  );
};

// Alternative pattern matching component
interface AsyncDataMatchProps<T, E = Error> {
  asyncData: AsyncData<T, E>;
  children: {
    notAsked?: () => React.ReactNode;
    loading?: () => React.ReactNode;
    success: (data: T) => React.ReactNode;
    failure?: (error: E) => React.ReactNode;
  };
}

export const AsyncDataMatch = <T, E = Error>({
  asyncData,
  children,
}: AsyncDataMatchProps<T, E>): React.ReactElement => {
  if (isNotAsked(asyncData)) {
    return <>{children.notAsked?.() || <div>Not asked</div>}</> as React.ReactElement;
  }

  if (isLoading(asyncData)) {
    return <>{children.loading?.() || <div>Loading...</div>}</> as React.ReactElement;
  }

  if (isSuccess(asyncData)) {
    return <>{children.success(asyncData.data)}</> as React.ReactElement;
  }

  if (isFailure(asyncData)) {
    return (
      <>{children.failure?.(asyncData.error) || <div>Error: {String(asyncData.error)}</div>}</>
    ) as React.ReactElement;
  }

  return <div>Unknown state</div>;
};
