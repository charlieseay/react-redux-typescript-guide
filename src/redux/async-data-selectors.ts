import { AsyncData, fold, isLoading, isSuccess, isFailure } from './async-data-adt';

export const selectAsyncDataLoading = <T, E>(
  asyncData: AsyncData<T, E>
): boolean => isLoading(asyncData);

export const selectAsyncDataSuccess = <T, E>(
  asyncData: AsyncData<T, E>
): boolean => isSuccess(asyncData);

export const selectAsyncDataFailure = <T, E>(
  asyncData: AsyncData<T, E>
): boolean => isFailure(asyncData);

export const selectAsyncDataValue = <T, E>(
  asyncData: AsyncData<T, E>
): T | null => {
  if (isSuccess(asyncData)) {
    return asyncData.data;
  }
  return null;
};

export const selectAsyncDataError = <T, E>(
  asyncData: AsyncData<T, E>
): E | null => {
  if (isFailure(asyncData)) {
    return asyncData.error;
  }
  return null;
};

export const selectAsyncDataStatus = <T, E>(
  asyncData: AsyncData<T, E>
): 'notAsked' | 'loading' | 'success' | 'failure' => {
  return fold(
    () => 'notAsked' as const,
    () => 'loading' as const,
    () => 'success' as const,
    () => 'failure' as const
  )(asyncData);
};
