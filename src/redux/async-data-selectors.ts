import { AsyncData, isNotAsked, isLoading, isSuccess, isFailure, toNullable } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

// Selector factories
export const selectAsyncData = <T, E>(state: AsyncDataState<T, E>): AsyncData<T, E> =>
  state.data;

export const selectIsNotAsked = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isNotAsked(state.data);

export const selectIsLoading = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isLoading(state.data);

export const selectIsSuccess = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isSuccess(state.data);

export const selectIsFailure = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isFailure(state.data);

export const selectData = <T, E>(state: AsyncDataState<T, E>): T | null =>
  toNullable(state.data);

export const selectError = <T, E>(state: AsyncDataState<T, E>): E | null => {
  const { data } = state;
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const selectIsLoaded = <T, E>(state: AsyncDataState<T, E>): boolean =>
  isSuccess(state.data) || isFailure(state.data);
