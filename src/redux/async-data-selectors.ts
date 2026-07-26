import { AsyncData, fold, getOrElse, isLoading, isSuccess, isFailure } from './async-data-adt';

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
  defaultValue: T
) => (asyncData: AsyncData<T, E>): T => getOrElse(defaultValue)(asyncData);

export const selectAsyncDataError = <T, E>(
  asyncData: AsyncData<T, E>
): E | null => {
  if (asyncData.type === 'Failure') {
    return asyncData.error;
  }
  return null;
};

export const selectAsyncDataMessage = <T, E extends Error>(
  asyncData: AsyncData<T, E>
): string => {
  return fold(
    () => '',
    () => 'Loading...',
    () => '',
    (error) => error.message || 'An error occurred'
  )(asyncData);
};
