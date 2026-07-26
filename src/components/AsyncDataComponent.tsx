import React from 'react';
import { RemoteData, fold } from '../redux/async-data-adt';

interface AsyncDataComponentProps<E, A> {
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
}: AsyncDataComponentProps<E, A>): React.ReactElement => {
  return <>
    {fold(
      onNotAsked,
      onLoading,
      onFailure,
      onSuccess,
    )(data)}
  </>;
};
