import { AsyncData, fold, isLoading, isSuccess, isFailure } from './async-data-adt';

export const selectAsyncDataLoading = <T, E>(data: AsyncData<T, E>): boolean => isLoading(data);

export const selectAsyncDataSuccess = <T, E>(data: AsyncData<T, E>): boolean => isSuccess(data);

export const selectAsyncDataFailure = <T, E>(data: AsyncData<T, E>): boolean => isFailure(data);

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
    () => 'notAsked',
    () => 'loading',
    () => 'success',
    () => 'failure',
    data
  );
};
