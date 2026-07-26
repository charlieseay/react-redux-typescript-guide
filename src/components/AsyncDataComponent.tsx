import React from 'react';
import { AsyncData, foldAsyncData } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = string> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (value: T) => React.ReactNode;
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
        data,
        () => onNotAsked?.() ?? <div>Not asked</div>,
        () => onLoading?.() ?? <div>Loading...</div>,
        (value) => <>{onSuccess(value)}</>,
        (error) => onFailure?.(error) ?? <div>Error: {String(error)}</div>
      )}
    </>
  );
};
