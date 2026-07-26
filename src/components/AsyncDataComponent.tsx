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
  onNotAsked,
  onLoading,
  onFailure,
  onSuccess,
}: AsyncDataComponentProps<E, A>): React.ReactElement => {
  return (
    <>
      {fold(
        () => onNotAsked?.() ?? <div>Not asked</div>,
        () => onLoading?.() ?? <div>Loading...</div>,
        (error) =>
          onFailure?.(error) ?? (
            <div>
              Error:{' '}
              {error instanceof Error ? error.message : String(error)}
            </div>
          ),
        (value) => <>{onSuccess(value)}</>
      )(data)}
    </>
  );
};
