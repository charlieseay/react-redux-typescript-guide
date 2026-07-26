import { AsyncData, fold, isLoading, isSuccess, isFailure, getOrElse } from './async-data-adt';

export const selectAsyncDataLoading = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isLoading(asyncData);

export const selectAsyncDataSuccess = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isSuccess(asyncData);

export const selectAsyncDataFailure = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  isFailure(asyncData);

export const selectAsyncDataValue = <T, E>(asyncData: AsyncData<T, E>): T | null =>
  fold(
    () => null,
    () => null,
    (data) => data,
    () => null
  )(asyncData);

export const selectAsyncDataError = <T, E>(asyncData: AsyncData<T, E>): E | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (error) => error
  )(asyncData);

export const selectAsyncDataValueOrDefault = <T, E>(defaultValue: T) => (asyncData: AsyncData<T, E>): T =>
  getOrElse(defaultValue)(asyncData);
