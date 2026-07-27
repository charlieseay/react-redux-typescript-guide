import { AsyncDataState } from './async-data-reducer';
import {
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  fold,
} from './async-data-adt';

export const selectAsyncData = <T, E>(
  state: AsyncDataState<T, E>
) => state.data;

export const selectIsNotAsked = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isNotAsked(state.data);

export const selectIsLoading = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isLoading(state.data);

export const selectIsSuccess = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isSuccess(state.data);

export const selectIsFailure = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isFailure(state.data);

export const selectData = <T, E>(
  state: AsyncDataState<T, E>
): T | null => {
  if (isSuccess(state.data)) {
    return state.data.data;
  }
  return null;
};

export const selectError = <T, E>(
  state: AsyncDataState<T, E>
): E | null => {
  if (isFailure(state.data)) {
    return state.data.error;
  }
  return null;
};

export const selectDataOrElse = <T, E>(
  defaultValue: T,
  state: AsyncDataState<T, E>
): T => getOrElse(defaultValue, state.data);

export const selectFold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R,
  state: AsyncDataState<T, E>
): R => fold(onNotAsked, onLoading, onSuccess, onFailure, state.data);
