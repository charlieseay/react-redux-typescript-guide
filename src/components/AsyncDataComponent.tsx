import React from 'react';
import { AsyncData, foldAsyncData } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E = string> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure: (error: E) => React.ReactNode;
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
      {foldAsyncData(data, {
        notAsked: () => onNotAsked?.() || <div>Not asked</div>,
        loading: () => onLoading?.() || <div>Loading...</div>,
        success: (value) => <>{onSuccess(value)}</>,
        failure: (error) => <>{onFailure(error)}</>,
      })}
    </>
  );
};
