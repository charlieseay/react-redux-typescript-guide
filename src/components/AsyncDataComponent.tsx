import React from 'react';
import { RemoteData, fold } from '../redux/async-data-adt';

interface AsyncDataComponentProps<E, A> {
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
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: E) => (
    <div>Error: {JSON.stringify(error)}</div>
  );

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onFailure || defaultFailure,
        onSuccess
      )(remoteData)}
    </>
  );
};
