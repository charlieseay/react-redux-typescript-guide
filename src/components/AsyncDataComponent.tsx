import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure, isNotAsked } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = string> {
  asyncData: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
  asyncData,
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onSuccess,
        onFailure
      )(asyncData)}
    </>
  );
};

export interface AsyncDataRenderProps<T, E = string> {
  asyncData: AsyncData<T, E>;
  children: {
    notAsked?: () => React.ReactNode;
    loading?: () => React.ReactNode;
    success: (data: T) => React.ReactNode;
    failure: (error: E) => React.ReactNode;
  };
}

export const AsyncDataRender = <T, E = string>({
  asyncData,
  children,
}: AsyncDataRenderProps<T, E>): React.ReactElement => {
  if (isNotAsked(asyncData)) {
    return <>{children.notAsked?.()}</> || <div>Not asked</div>;
  }
  if (isLoading(asyncData)) {
    return <>{children.loading?.()}</> || <div>Loading...</div>;
  }
  if (isSuccess(asyncData)) {
    return <>{children.success(asyncData.data)}</>;
  }
  if (isFailure(asyncData)) {
    return <>{children.failure(asyncData.error)}</>;
  }
  return <div>Unknown state</div>;
};
