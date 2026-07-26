import React from 'react';
import { AsyncData, fold } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = string> {
  asyncData: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

export const AsyncDataComponent = <T, E = string>({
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
