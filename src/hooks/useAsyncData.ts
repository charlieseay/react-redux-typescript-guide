import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { RemoteData, fold } from '../redux/async-data-adt';
import { AppState } from '../redux/store';

export interface UseAsyncDataResult<E, A> {
  data: RemoteData<E, A>;
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  error: E | null;
  value: A | null;
  refetch: () => void;
}

export const useAsyncData = <E, A>(
  selector: (state: AppState) => RemoteData<E, A>,
  refetchFn?: () => void
): UseAsyncDataResult<E, A> => {
  const dispatch = useDispatch();
  const data = useSelector(selector);

  const result = fold<E, A, Partial<UseAsyncDataResult<E, A>>>(
    () => ({
      isLoading: false,
      isSuccess: false,
      isFailure: false,
      error: null,
      value: null,
    }),
    () => ({
      isLoading: true,
      isSuccess: false,
      isFailure: false,
      error: null,
      value: null,
    }),
    (error) => ({
      isLoading: false,
      isSuccess: false,
      isFailure: true,
      error,
      value: null,
    }),
    (value) => ({
      isLoading: false,
      isSuccess: true,
      isFailure: false,
      error: null,
      value,
    })
  )(data);

  const refetch = useCallback(() => {
    if (refetchFn) {
      dispatch(refetchFn as any);
    }
  }, [dispatch, refetchFn]);

  return {
    data,
    ...result,
    refetch,
  } as UseAsyncDataResult<E, A>;
};
