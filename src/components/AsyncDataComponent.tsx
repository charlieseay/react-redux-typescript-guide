import React from 'react';
import { AsyncData, fold } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<T, E = Error> {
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
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: E) => (
    <div>
      Error: {error instanceof Error ? error.message : String(error)}
    </div>
  );

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onSuccess,
        onFailure || defaultFailure
      )(asyncData)}
    </>
  );
};
