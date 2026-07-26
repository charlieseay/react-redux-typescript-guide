import { AsyncData, isSuccess, isLoading, isFailure, isNotAsked } from '../redux/async-data-adt';

export const selectAsyncDataIsLoading = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data);

export const selectAsyncDataIsSuccess = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data);

export const selectAsyncDataIsFailure = <T, E>(data: AsyncData<T, E>): boolean =>
  isFailure(data);

export const selectAsyncDataIsNotAsked = <T, E>(data: AsyncData<T, E>): boolean =>
  isNotAsked(data);

export const selectAsyncDataPayload = <T, E>(data: AsyncData<T, E>): T | null =>
  isSuccess(data) ? data.payload : null;

export const selectAsyncDataError = <T, E>(data: AsyncData<T, E>): E | null =>
  isFailure(data) ? data.error : null;
