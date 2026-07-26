import { AsyncData, isInitial, isPending, isSuccess, isFailure } from './async-data.types';

/**
 * Selector utilities for AsyncData
 */

export const selectIsInitial = <T,>(data: AsyncData<T>): boolean => isInitial(data);

export const selectIsPending = <T,>(data: AsyncData<T>): boolean => isPending(data);

export const selectIsSuccess = <T,>(data: AsyncData<T>): boolean => isSuccess(data);

export const selectIsFailure = <T,>(data: AsyncData<T>): boolean => isFailure(data);

export const selectData = <T,>(data: AsyncData<T>): T | null => {
  if (isSuccess(data)) {
    return data.payload;
  }
  return null;
};

export const selectError = <T,>(data: AsyncData<T>): string | null => {
  if (isFailure(data)) {
    return typeof data.error === 'string' ? data.error : data.error;
  }
  return null;
};

export const selectIsLoading = <T,>(data: AsyncData<T>): boolean => {
  return isPending(data);
};

export const selectHasData = <T,>(data: AsyncData<T>): boolean => {
  return isSuccess(data);
};

export const selectHasError = <T,>(data: AsyncData<T>): boolean => {
  return isFailure(data);
};
