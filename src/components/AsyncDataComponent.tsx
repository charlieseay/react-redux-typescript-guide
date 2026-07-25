import React from 'react';
import { useSelector } from 'react-redux';
import { AsyncData, foldAsyncData } from '../redux/async-data-adt';
import { RootState } from '../redux/store';

export interface AsyncDataComponentProps<T, E = Error> {
  asyncData: AsyncData<T, E>;
  onLoading?: () => React.ReactNode;
  onSuccess: (data: T) => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onNotAsked?: () => React.ReactNode;
}

/**
 * Component for rendering async data states
 * Uses pattern matching via foldAsyncData
 */
export const AsyncDataComponent = <T, E = Error>({
  asyncData,
  onLoading,
  onSuccess,
  onFailure,
  onNotAsked,
}: AsyncDataComponentProps<T, E>): React.ReactElement => {
  return (
    <>
      {foldAsyncData(asyncData, {
        notAsked: () => onNotAsked?.() || <div>Not asked</div>,
        loading: () => onLoading?.() || <div>Loading...</div>,
        success: (data) => <>{onSuccess(data)}</>,
        failure: (error) => onFailure?.(error) || <div>Error: {String(error)}</div>,
      })}
    </>
  );
};

/**
 * Hook for using async data in components
 */
export const useAsyncData = <T, E = Error>(
  selector: (state: RootState) => AsyncData<T, E>
): AsyncData<T, E> => {
  return useSelector(selector);
};
