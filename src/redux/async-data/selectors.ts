import { AsyncData, fold, getOrElse, isLoading, isSuccess, isFailure } from './types';

/**
 * Selector utilities for AsyncData
 */

export const selectAsyncDataLoading = <E, A>(data: AsyncData<E, A>): boolean => isLoading(data);

export const selectAsyncDataSuccess = <E, A>(data: AsyncData<E, A>): boolean => isSuccess(data);

export const selectAsyncDataFailure = <E, A>(data: AsyncData<E, A>): boolean => isFailure(data);

export const selectAsyncDataValue = <E, A>(data: AsyncData<E, A>): A | null => {
  if (isSuccess(data)) {
    return data.value;
  }
  return null;
};

export const selectAsyncDataError = <E, A>(data: AsyncData<E, A>): E | null => {
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const selectAsyncDataValueOrElse = <E, A>(defaultValue: A) => (
  data: AsyncData<E, A>
): A => getOrElse(defaultValue)(data);

export const selectAsyncDataRender = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onSuccess: (value: A) => B,
  onFailure: (error: E) => B
) => (data: AsyncData<E, A>): B => fold(onNotAsked, onLoading, onSuccess, onFailure)(data);
