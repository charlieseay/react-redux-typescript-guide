import React from 'react';
import { AsyncData, fold } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E> {
  data: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

const defaultNotAsked = () => <div>Not asked</div>;
const defaultLoading = () => <div>Loading...</div>;
const defaultFailure = (error: unknown) => <div>Error: {String(error)}</div>;

export const AsyncDataComponent = <T, E>(
  props: AsyncDataComponentProps<T, E>
): JSX.Element => {
  const {
    data,
    onNotAsked = defaultNotAsked,
    onLoading = defaultLoading,
    onSuccess,
    onFailure = defaultFailure,
  } = props;

  return (
    <>
      {fold(
        onNotAsked,
        onLoading,
        onSuccess,
        onFailure
      )(data) as JSX.Element}
    </>
  );
};
