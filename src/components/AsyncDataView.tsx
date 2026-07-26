import React from 'react';
import { RemoteData, fold } from '../redux/async-data-adt';

interface AsyncDataViewProps<E, A> {
  remoteData: RemoteData<E, A>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: A) => React.ReactNode;
}

export const AsyncDataView = <E, A>({
  remoteData,
  onNotAsked,
  onLoading,
  onFailure,
  onSuccess,
}: AsyncDataViewProps<E, A>): React.ReactElement => {
  return (
    <>
      {fold(
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
        (data) => <>{onSuccess(data)}</>,
        remoteData
      )}
    </>
  );
};
