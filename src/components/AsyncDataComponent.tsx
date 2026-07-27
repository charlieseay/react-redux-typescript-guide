import React from 'react';
import { AsyncData, fold, isLoading, isSuccess, isFailure, isNotAsked } from '../redux/async-data-adt';

interface AsyncDataComponentProps<T, E = Error> {
  asyncData: AsyncData<T, E>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
}

const defaultNotAsked = () => <div>Not asked</div>;
const defaultLoading = () => <div>Loading...</div>;
const defaultFailure = (error: Error) => <div>Error: {error.message}</div>;

export const AsyncDataComponent: React.FC<AsyncDataComponentProps> = ({
  asyncData,
  onNotAsked = defaultNotAsked,
  onLoading = defaultLoading,
  onSuccess,
  onFailure = defaultFailure,
}) => {
  return (
    <>
      {fold(
        onNotAsked,
        onLoading,
        onSuccess,
        onFailure
      )(asyncData)}
    </>
  );
};

// Alternative hook-based approach
export const useAsyncData = <T, E = Error>(asyncData: AsyncData<T, E>) => ({
  isNotAsked: isNotAsked(asyncData),
  isLoading: isLoading(asyncData),
  isSuccess: isSuccess(asyncData),
  isFailure: isFailure(asyncData),
  data: isSuccess(asyncData) ? asyncData.data : null,
  error: isFailure(asyncData) ? asyncData.error : null,
});
