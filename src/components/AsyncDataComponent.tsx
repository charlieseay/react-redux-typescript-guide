import React from 'react';
import { RemoteData, fold } from '../redux/async-data-adt';

export interface AsyncDataComponentProps<E, A> {
  data: RemoteData<E, A>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: A) => React.ReactNode;
}

/**
 * Component for rendering async data with ADT pattern
 */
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
        () => onNotAsked?.() || <div>Not asked</div>,
        () => onLoading?.() || <div>Loading...</div>,
        (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
        (successData) => <>{onSuccess(successData)}</>
      )(data)}
    </>
  );
};

export default AsyncDataComponent;
