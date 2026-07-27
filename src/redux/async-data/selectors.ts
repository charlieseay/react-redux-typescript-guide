import { AsyncData, fold, isLoading, isSuccess, isFailure, getOrElse } from './types';

/**
 * Selector to check if data is loading
 */
export const selectIsLoading = <E, A>(data: AsyncData<E, A>): boolean => isLoading(data);

/**
 * Selector to check if data loaded successfully
 */
export const selectIsSuccess = <E, A>(data: AsyncData<E, A>): boolean => isSuccess(data);

/**
 * Selector to check if data failed to load
 */
export const selectIsFailure = <E, A>(data: AsyncData<E, A>): boolean => isFailure(data);

/**
 * Selector to get the data value or undefined
 */
export const selectData = <E, A>(data: AsyncData<E, A>): A | undefined =>
  fold({
    onNotAsked: () => undefined,
    onLoading: () => undefined,
    onSuccess: (value) => value,
    onFailure: () => undefined,
  })(data);

/**
 * Selector to get the error or undefined
 */
export const selectError = <E, A>(data: AsyncData<E, A>): E | undefined =>
  fold({
    onNotAsked: () => undefined,
    onLoading: () => undefined,
    onSuccess: () => undefined,
    onFailure: (error) => error,
  })(data);

/**
 * Selector to get data with a default value
 */
export const selectDataOrElse = <E, A>(defaultValue: A) => (data: AsyncData<E, A>): A =>
  getOrElse(defaultValue)(data);
