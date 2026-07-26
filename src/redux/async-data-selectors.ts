import { AsyncDataState } from './async-data-reducer';
import { AsyncData, fold, getOrElse, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';

export const selectAsyncData = <T, E>(state: AsyncDataState<T, E>): AsyncData<T, E> =>
  state.data;

export const selectAsyncDataIsLoading = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isLoading(state.data);

export const selectAsyncDataIsSuccess = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isSuccess(state.data);

export const selectAsyncDataIsFailure = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isFailure(state.data);

export const selectAsyncDataIsNotAsked = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isNotAsked(state.data);

export const selectAsyncDataValue = <T, E>(state: AsyncDataState<T, E>): T | null =>
  isSuccess(state.data) ? state.data.data : null;

export const selectAsyncDataError = <T, E>(state: AsyncDataState<T, E>): E | null =>
  isFailure(state.data) ? state.data.error : null;

export const selectAsyncDataOrElse = <T, E>(defaultValue: T) => (
  state: AsyncDataState<T, E>
): T => getOrElse(defaultValue, state.data);

export const selectAsyncDataFold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R
) => (state: AsyncDataState<T, E>): R =>
  fold(onNotAsked, onLoading, onSuccess, onFailure, state.data);
