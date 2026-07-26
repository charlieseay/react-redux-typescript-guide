import { AsyncData, fold, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';

export const selectAsyncDataIsLoading = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data);

export const selectAsyncDataIsSuccess = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data);

export const selectAsyncDataIsFailure = <T, E>(data: AsyncData<T, E>): boolean =>
  isFailure(data);

export const selectAsyncDataIsNotAsked = <T, E>(data: AsyncData<T, E>): boolean =>
  isNotAsked(data);

export const selectAsyncDataValue = <T, E>(data: AsyncData<T, E>): T | null => {
  if (isSuccess(data)) {
    return data.data;
  }
  return null;
};

export const selectAsyncDataError = <T, E>(data: AsyncData<T, E>): E | null => {
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const selectAsyncDataStatus = <T, E>(
  data: AsyncData<T, E>
): 'notAsked' | 'loading' | 'success' | 'failure' => {
  return fold(
    () => 'notAsked' as const,
    () => 'loading' as const,
    () => 'success' as const,
    () => 'failure' as const
  )(data);
};
