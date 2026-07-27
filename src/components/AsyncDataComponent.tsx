import React from 'react';
import { RemoteData, fold, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<E, A> {
  remoteData: RemoteData<E, A>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: A) => React.ReactNode;
}

export const AsyncDataComponent = <E, A>({
  remoteData,
  onNotAsked,
  onLoading,
  onFailure,
  onSuccess,
}: AsyncDataComponentProps<E, A>): React.ReactElement => {
  return (
    <>
      {fold(
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
        (data) => <>{onSuccess(data)}</>
      )(remoteData)}
    </>
  );
};

export const useAsyncData = <E, A>(
  remoteData: RemoteData<E, A>
) => ({
  isLoading: isLoading(remoteData),
  isSuccess: isSuccess(remoteData),
  isFailure: isFailure(remoteData),
  data: isSuccess(remoteData) ? remoteData.data : null,
  error: isFailure(remoteData) ? remoteData.error : null,
});
