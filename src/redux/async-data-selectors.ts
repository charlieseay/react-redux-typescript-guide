import { AsyncData, fold, isLoading, isSuccess, isFailure, toNullable } from './async-data-adt';

export const selectAsyncDataIsLoading = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data);

export const selectAsyncDataIsSuccess = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data);

export const selectAsyncDataIsFailure = <T, E>(data: AsyncData<T, E>): boolean =>
  isFailure(data);

export const selectAsyncDataValue = <T, E>(data: AsyncData<T, E>): T | null =>
  toNullable(data);

export const selectAsyncDataError = <T, E>(data: AsyncData<T, E>): E | null => {
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const selectAsyncDataFold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R
) => (data: AsyncData<T, E>): R =>
  fold(onNotAsked, onLoading, onSuccess, onFailure)(data);
